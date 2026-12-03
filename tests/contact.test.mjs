import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createContactHandler } from '../src/lib/contact-submission.ts';
import { createGmailDelivery } from '../src/lib/gmail-delivery.ts';
import { createFormGuard } from '../src/lib/contact-form-guard.ts';

const valid = { topic: 'employment', name: 'Recruiter', email: 'person@example.com', company: 'Example', role: 'Data Engineer', arrangement: 'remote', message: 'Hello, we have a data engineering opportunity.', challengeToken: 'verified-test-token' };
const request = (data, origin = 'https://roquidata.com') => new Request('https://roquidata.com/api/contact', { method: 'POST', headers: { 'content-type': 'application/json', origin }, body: JSON.stringify(data) });
function setup(overrides = {}) {
  const sent = [];
  const handler = createContactHandler({ allowFreelance: true,
    verifyChallenge: async token => token === 'verified-test-token',
    deliver: async message => { sent.push(message); return true; }, ...overrides });
  return { handler, sent };
}
test('employment delivery uses visitor reply-to and ignores a client-supplied destination', async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(request({ ...valid, to: 'attacker@example.com' }))).status, 200);
  assert.equal(sent[0].to, undefined);
  assert.equal(sent[0].replyTo, valid.email);
  assert.match(sent[0].subject, /Planilla/);
  assert.match(sent[0].text, /remote/);
});
test('freelance has separate fields and optional budget', async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(request({ ...valid, topic: 'freelance', role: undefined, arrangement: undefined, project: 'Data migration' }))).status, 200);
  assert.match(sent[0].subject, /Freelance/);
  assert.match(sent[0].text, /Data migration/);
});
test('invalid and disabled requests never send email', async () => {
  const { handler, sent } = setup({ allowFreelance: false });
  for (const data of [{ ...valid, email: 'bad' }, { ...valid, role: '' }, { ...valid, name: 'Name\r\nInjected' }, { ...valid, message: 'short' }, { ...valid, topic: 'freelance' }, null]) {
    assert.equal((await handler(request(data))).status, 400);
  }
  assert.equal((await handler(request(valid, 'https://other.example'))).status, 403);
  assert.equal((await handler(request({ ...valid, message: 'a'.repeat(13000) }))).status, 413);
  assert.equal(sent.length, 0);
});
test('honeypot does not send and missing configuration returns unavailable', async () => {
  const { handler, sent } = setup({ deliver: undefined });
  assert.equal((await handler(request({ ...valid, website: 'spam' }))).status, 200);
  assert.equal((await handler(request(valid))).status, 503);
  assert.equal(sent.length, 0);
});
test('provider failures and timeouts never report success', async () => {
  for (const send of [async () => false, async () => { throw new Error('private credentials or timeout'); }]) {
    const { handler } = setup({ deliver: send });
    const result = await handler(request(valid));
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { error: 'delivery_failed' });
  }
});
test('missing, invalid and failed bot verification never send email', async () => {
  const { handler, sent } = setup();
  for (const challengeToken of [undefined, '', 'forged-token']) assert.equal((await handler(request({ ...valid, challengeToken }))).status, 403);
  assert.equal(sent.length, 0);
  const failed = setup({ verifyChallenge: async () => { throw new Error('network error'); } });
  assert.equal((await failed.handler(request(valid))).status, 403);
  assert.equal(failed.sent.length, 0);
  assert.equal((await setup({ verifyChallenge: undefined }).handler(request(valid))).status, 503);
});
test('Nodemailer delivers to the fixed private inbox with visitor reply-to', async () => {
  const requests = [];
  const deliver = createGmailDelivery({ appPassword: 'abcd efgh ijkl mnop',
    transport: { sendMail: async message => { requests.push(message); return { accepted: ['roquidata@gmail.com'], rejected: [] }; } } });
  assert.equal(await deliver({ replyTo: valid.email, subject: 'Planilla · Ingeniería', text: 'Mensaje de prueba' }), true);
  assert.equal(requests[0].to, 'roquidata@gmail.com');
  assert.equal(requests[0].from.address, 'roquidata@gmail.com');
  assert.equal(requests[0].replyTo, valid.email);
  assert.equal(requests[0].subject, 'Planilla · Ingeniería');
  assert.equal(requests[0].disableFileAccess, true);
  assert.equal(requests[0].disableUrlAccess, true);
  assert.equal(createGmailDelivery({}), undefined);
});
test('Gmail authentication failure prevents sending and rejected delivery returns false', async () => {
  const credentials = { appPassword: 'abcdefghijklmnop' };
  const rejected = createGmailDelivery({ ...credentials, transport: { sendMail: async () => { throw new Error('SMTP auth failed'); } } });
  await assert.rejects(rejected({ replyTo: valid.email, subject: 'Test', text: 'Test' }));
  const failed = createGmailDelivery({ ...credentials, transport: { sendMail: async () => ({ accepted: [], rejected: ['roquidata@gmail.com'] }) } });
  assert.equal(await failed({ replyTo: valid.email, subject: 'Test', text: 'Test' }), false);
});
test('local form token requires a minimum delay and cannot be reused', async () => {
  let time = 1_000_000;
  const guard = createFormGuard('test-secret', () => time);
  const ticket = guard.issue('roquidata.com');
  assert.equal(await guard.verify(ticket.token, 'roquidata.com'), false);
  time += 3000;
  assert.equal(await guard.verify(ticket.token, 'roquidata.com'), true);
  assert.equal(await guard.verify(ticket.token, 'roquidata.com'), false);
});
test('local form token rejects forged, expired and wrong-host requests', async () => {
  let time = 1_000_000;
  const guard = createFormGuard('test-secret', () => time);
  const ticket = guard.issue('roquidata.com');
  time += 4000;
  assert.equal(await guard.verify(ticket.token, 'evil.example'), false);
  const [payload, signature] = ticket.token.split('.');
  assert.equal(await guard.verify(`${payload}.${signature.slice(0, -1)}`, 'roquidata.com'), false);
  assert.equal(await guard.verify('forged', 'roquidata.com'), false);
  const altered = Buffer.from(JSON.stringify({ issuedAt: 1, hostname: 'roquidata.com', nonce: 'test' })).toString('base64url');
  assert.equal(await guard.verify(`${altered}.${signature}`, 'roquidata.com'), false);
  time += 30 * 60_000;
  assert.equal(await guard.verify(ticket.token, 'roquidata.com'), false);
  assert.equal(createFormGuard(), undefined);
});
test('repeated attempts are limited before provider call', async () => {
  const { handler, sent } = setup();
  for (let count = 0; count < 5; count++) assert.equal((await handler(request(valid))).status, 200);
  assert.equal((await handler(request(valid))).status, 429);
  assert.equal(sent.length, 5);
});
test('public pages and form code do not contain the private inbox', async () => {
  for (const file of ['../src/profile.ts', '../src/components/contact-form.tsx', '../src/views/site-layout.tsx', '../src/views/info-pages.tsx']) {
    const source = await readFile(new URL(file, import.meta.url), 'utf8');
    assert.doesNotMatch(source, /roquidata@gmail\.com|mailto:/);
  }
});
test('email rate limit survives changing the IP header', async () => {
  const { handler } = setup();
  for (let index = 0; index < 5; index++) {
    const req = request(valid);
    req.headers.set('x-forwarded-for', `192.0.2.${index}`);
    assert.equal((await handler(req)).status, 200);
  }
  const req = request(valid);
  req.headers.set('x-forwarded-for', '192.0.2.99');
  assert.equal((await handler(req)).status, 429);
});
