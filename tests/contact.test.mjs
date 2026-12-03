import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createContactHandler } from '../src/lib/contact-submission.ts';

const valid = { topic: 'employment', name: 'Recruiter', email: 'person@example.com', company: 'Example', role: 'Data Engineer', arrangement: 'remote', message: 'Hello, we have a data engineering opportunity.' };
const request = (data, origin = 'https://roquidata.com') => new Request('https://roquidata.com/api/contact', { method: 'POST', headers: { 'content-type': 'application/json', origin }, body: JSON.stringify(data) });
function setup(overrides = {}) {
  const sent = [];
  const handler = createContactHandler({ apiKey: 'test-key', from: 'Roquidata <contact@roquidata.com>', allowFreelance: true,
    fetch: async (url, options) => { sent.push({ url, ...JSON.parse(options.body) }); return Response.json({ id: 'mock-email' }); }, ...overrides });
  return { handler, sent };
}
test('employment delivery uses fixed recipient and visitor reply-to', async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(request({ ...valid, to: 'attacker@example.com' }))).status, 200);
  assert.deepEqual(sent[0].to, ['contact@roquidata.com']);
  assert.equal(sent[0].reply_to, valid.email);
  assert.match(sent[0].subject, /Planilla/);
  assert.match(sent[0].text, /remote/);
});
test('freelance has separate fields and optional budget', async () => {
  const { handler, sent } = setup();
  assert.equal((await handler(request({ ...valid, topic: 'freelance', role: undefined, arrangement: undefined, project: 'Data migration' }))).status, 200);
  assert.match(sent[0].subject, /Freelance/);
  assert.match(sent[0].text, /Data migration/);
});
test('invalid and disabled requests never contact Resend', async () => {
  const { handler, sent } = setup({ allowFreelance: false });
  for (const data of [{ ...valid, email: 'bad' }, { ...valid, role: '' }, { ...valid, name: 'Name\r\nInjected' }, { ...valid, message: 'short' }, { ...valid, topic: 'freelance' }, null]) {
    assert.equal((await handler(request(data))).status, 400);
  }
  assert.equal((await handler(request(valid, 'https://other.example'))).status, 403);
  assert.equal((await handler(request({ ...valid, message: 'a'.repeat(13000) }))).status, 413);
  assert.equal(sent.length, 0);
});
test('honeypot does not send and missing configuration returns unavailable', async () => {
  const { handler, sent } = setup({ apiKey: undefined });
  assert.equal((await handler(request({ ...valid, website: 'spam' }))).status, 200);
  assert.equal((await handler(request(valid))).status, 503);
  assert.equal(sent.length, 0);
});
test('provider failures and timeouts never report success', async () => {
  for (const send of [async () => Response.json({ error: 'private detail' }, { status: 403 }), async () => { throw new Error('timeout'); }, async () => Response.json({})]) {
    const { handler } = setup({ fetch: send });
    const result = await handler(request(valid));
    assert.equal(result.status, 502);
    assert.deepEqual(await result.json(), { error: 'delivery_failed' });
  }
});
test('repeated attempts are limited before provider call', async () => {
  const { handler, sent } = setup();
  for (let count = 0; count < 5; count++) assert.equal((await handler(request(valid))).status, 200);
  assert.equal((await handler(request(valid))).status, 429);
  assert.equal(sent.length, 5);
});
