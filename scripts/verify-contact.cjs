const { loadEnvConfig } = require(require.resolve("@next/env", { paths: [require.resolve("next/package.json")] }));
const nodemailer = require("nodemailer");

async function main() {
  loadEnvConfig(process.cwd());
  const password = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  const keys = ["GMAIL_APP_PASSWORD"];
  for (const key of keys) console.log(`${key}: ${process.env[key]?.trim() ? "configurada" : "pendiente"}`);
  if (!process.argv.includes("--smtp")) return;
  if (!password || !/^[a-zA-Z0-9]{16}$/.test(password)) {
    console.log("SMTP: falta una contraseña de aplicación válida de 16 caracteres.");
    process.exitCode = 1;
    return;
  }
  const transport = nodemailer.createTransport({
    host: "smtp.gmail.com", port: 465, secure: true,
    auth: { user: "roquidata@gmail.com", pass: password },
    connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    logger: false, debug: false,
  });
  try {
    await transport.verify();
    console.log("SMTP: conexión y autenticación correctas. No se ha enviado ningún correo.");
  } catch (error) {
    const codes = ["EAUTH", "ECONNECTION", "ETIMEDOUT", "EDNS", "ESOCKET", "ECONNREFUSED", "ENOTFOUND"];
    console.log(`SMTP: verificación fallida (${codes.includes(error.code) ? error.code : "error de conexión"}).`);
    process.exitCode = 1;
  } finally { transport.close(); }
}

main().catch(() => { console.log("No se pudo comprobar la configuración; no se han mostrado credenciales."); process.exitCode = 1; });
