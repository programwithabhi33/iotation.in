# Iotation Astro site

## Contact form email setup

The contact form posts to the server-side `/api/contact` endpoint. It sends the message to `contact@iotation.in`; the submitted email is used as the reply-to address. SMTP credentials stay on the server and must never be added to client code.

Copy `.env.example` to `.env` and fill in the SMTP username and password shown in your Mailtrap Email Sandbox's **Integration → SMTP** settings. Mailtrap's sandbox captures the email in its test inbox instead of delivering it to a real inbox. For actual SMTP delivery in production, use Brevo's SMTP host, SMTP login, SMTP key, and a verified sender address. Do not use a Brevo API key as the SMTP password.

After installing dependencies, run `npm run dev`. For production, run `npm run build` and start the Node standalone server with `npm start`; configure the `SMTP_*` variables in the hosting environment. The production server must use the Node adapter runtime because the contact endpoint sends email on demand.

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | Mailtrap sandbox: `sandbox.smtp.mailtrap.io`; Brevo production: `smtp-relay.brevo.com` |
| `SMTP_PORT` | Mailtrap sandbox: `2525`; Brevo: usually `587` |
| `SMTP_SECURE` | `false` for ports 2525/587; `true` for implicit TLS on port 465 |
| `SMTP_USER` | SMTP account login |
| `SMTP_PASS` | Mailtrap sandbox password locally; Brevo SMTP key in production |
| `SMTP_FROM` | Sender address for the selected mail service |

Install the project dependencies with `npm install` after pulling this change so the lockfile can be refreshed for the server adapter and mail library.
