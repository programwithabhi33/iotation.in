import type { APIRoute } from 'astro';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import nodemailer from 'nodemailer';

export const prerender = false;

const env = (name: string) => process.env[name] ?? import.meta.env[name];

const json = (body: Record<string, unknown>, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
        },
    });

const readField = (value: unknown, maxLength: number) =>
    typeof value === 'string' && value.length <= maxLength ? value.trim() : null;

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
})[character]!);

export const POST: APIRoute = async ({ request }) => {
    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > 16_000) return json({ error: 'Request is too large.' }, 413);

    let payload: unknown;
    try {
        payload = await request.json();
    } catch {
        return json({ error: 'Invalid request.' }, 400);
    }

    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        return json({ error: 'Invalid request.' }, 400);
    }

    const fields = payload as Record<string, unknown>;
    const first = readField(fields.first, 100);
    const last = readField(fields.last, 100);
    const phone = readField(fields.phone, 40);
    const email = readField(fields.email, 254);
    const message = readField(fields.message, 5000);

    if (
        first === null || !first ||
        last === null ||
        phone === null || !phone ||
        email === null || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
        message === null
    ) {
        return json({ error: 'Please check the form fields and try again.' }, 400);
    }

    const host = env('SMTP_HOST');
    const user = env('SMTP_USER');
    const pass = env('SMTP_PASS');
    const from = env('SMTP_FROM');
    const port = Number(env('SMTP_PORT') || 587);
    const secureSetting = env('SMTP_SECURE');
    const secure = secureSetting
        ? secureSetting.toLowerCase() === 'true'
        : port === 465;

    if (!host || !user || !pass || !from || !Number.isInteger(port) || port < 1 || port > 65535) {
        console.error('[contact] SMTP settings are incomplete.');
        return json({ error: 'The contact form is temporarily unavailable. Please email contact@iotation.in.' }, 503);
    }

    let smtpAddress: string;
    try {
        const addresses = await lookup(host, { all: true, verbatim: false });
        smtpAddress = addresses.find((address) => address.family === 4)?.address
            ?? addresses[0]?.address
            ?? '';
        if (!smtpAddress) throw new Error('SMTP host resolved without an address.');
    } catch (error) {
        console.error('[contact] SMTP hostname resolution failed:', error instanceof Error ? error.message : 'Unknown DNS error');
        return json({ error: 'The email service cannot be reached right now. Please try again later or email contact@iotation.in.' }, 503);
    }

    const transporter = nodemailer.createTransport({
        host: smtpAddress,
        port,
        secure,
        tls: isIP(host) ? undefined : { servername: host },
        auth: { user, pass },
        connectionTimeout: 15_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
    });

    try {
        const name = `${first} ${last}`.trim();
        const headerName = name.replace(/[\r\n]+/g, ' ');
        const safeName = escapeHtml(name);
        const safeEmail = escapeHtml(email);
        const safePhone = escapeHtml(phone);
        const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');
        await transporter.sendMail({
            from,
            to: 'contact@iotation.in',
            replyTo: { address: email, name: headerName },
            subject: `Website enquiry from ${headerName}`,
            text: [
                `Name: ${name}`,
                `Phone Number: ${phone}`,
                `Email: ${email}`,
                '',
                'Comment or Message:',
                message,
            ].join('\n'),
            html: `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background-color:#f4f2f7;font-family:Arial,Helvetica,sans-serif;color:#25212c;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:680px;margin:0 auto;background:#ffffff;border:1px solid #e7e3ed;border-radius:8px;overflow:hidden;">
    <tr>
      <td style="padding:24px 30px;background:#3e2a6e;border-bottom:4px solid #e8832a;">
        <div style="font-size:20px;font-weight:700;letter-spacing:1px;color:#ffffff;">IOTATION</div>
        <div style="margin-top:5px;font-size:13px;color:#e6e1ef;">Website contact enquiry</div>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 30px 12px;">
        <h1 style="margin:0;color:#3e2a6e;font-size:22px;line-height:1.35;">New website enquiry</h1>
        <p style="margin:8px 0 20px;color:#686570;font-size:14px;line-height:1.6;">A visitor has submitted the contact form.</p>
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;font-size:14px;">
          <tr><td width="130" style="padding:11px 12px;background:#f8f7fa;border-bottom:1px solid #e7e5eb;color:#686570;font-weight:700;">Name</td><td style="padding:11px 12px;background:#f8f7fa;border-bottom:1px solid #e7e5eb;color:#25212c;">${safeName}</td></tr>
          <tr><td width="130" style="padding:11px 12px;border-bottom:1px solid #e7e5eb;color:#686570;font-weight:700;">Email</td><td style="padding:11px 12px;border-bottom:1px solid #e7e5eb;color:#25212c;">${safeEmail}</td></tr>
          <tr><td width="130" style="padding:11px 12px;background:#f8f7fa;color:#686570;font-weight:700;">Phone</td><td style="padding:11px 12px;background:#f8f7fa;color:#25212c;">${safePhone}</td></tr>
        </table>
        <h2 style="margin:24px 0 9px;color:#3e2a6e;font-size:16px;">Message</h2>
        <div style="padding:16px;background:#fbfafc;border-left:3px solid #e8832a;color:#37333d;font-size:14px;line-height:1.7;overflow-wrap:anywhere;">${safeMessage || '<span style="color:#85818b;font-style:italic;">No message provided.</span>'}</div>
        <p style="margin:22px 0 8px;color:#686570;font-size:12px;line-height:1.6;">Reply to this email to respond directly to ${safeName}.</p>
      </td>
    </tr>
    <tr><td style="padding:14px 30px;background:#f8f7fa;border-top:1px solid #e7e5eb;color:#85818b;font-size:11px;">Sent from the IoTation website contact form</td></tr>
  </table>
</body>
</html>`,
        });
        return json({ ok: true });
    } catch (error) {
        const smtpError = error as NodeJS.ErrnoException;
        const unreachable = ['EDNS', 'ENOTFOUND', 'EAI_AGAIN', 'ETIMEDOUT', 'ECONNECTION', 'ECONNREFUSED', 'EHOSTUNREACH', 'ENETUNREACH'].includes(smtpError.code ?? '');
        console.error('[contact] SMTP delivery failed:', smtpError.code ?? 'SMTP_ERROR', error instanceof Error ? error.message : 'Unknown SMTP error');
        return json({
            error: unreachable
                ? 'The email service is temporarily unreachable. Please try again later or email contact@iotation.in.'
                : 'Your message could not be sent. Please check back later or email contact@iotation.in.',
        }, 503);
    }
};
