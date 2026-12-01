import nodemailer from 'nodemailer';

const env = process.env;
let transporter = null;

export function isMailConfigured() {
  return Boolean(env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS && env.MAIL_TO && env.MAIL_FROM);
}

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT) || 587,
      secure: env.SMTP_SECURE === 'true', // true for port 465
      auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
    });
  }
  return transporter;
}

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/** Removes CR/LF so user input can never inject email headers. */
const oneLine = (s = '') => String(s).replace(/[\r\n]+/g, ' ').slice(0, 200);

const LABELS = {
  quote: [
    ['fullName', 'Full name'],
    ['companyName', 'Company'],
    ['email', 'Email'],
    ['phone', 'Phone'],
    ['country', 'Country'],
    ['service', 'Service'],
    ['material', 'Material'],
    ['quantity', 'Estimated quantity'],
    ['deliveryDate', 'Required delivery'],
    ['requirements', 'Requirements'],
  ],
  contact: [
    ['name', 'Name'],
    ['email', 'Email'],
    ['phone', 'Phone'],
    ['message', 'Message'],
  ],
};

export async function sendInquiryMail({ kind, data, attachment, ip }) {
  const rows = LABELS[kind].filter(([k]) => data[k]);
  const who = kind === 'quote' ? `${data.fullName} (${data.companyName})` : data.name;
  const subject = oneLine(kind === 'quote' ? `Quotation request: ${who} · ${data.service}` : `Website message: ${who}`);

  const textBody = [
    kind === 'quote' ? 'New quotation request from the website' : 'New contact message from the website',
    '',
    ...rows.map(([k, l]) => `${l}: ${data[k]}`),
    '',
    attachment ? `Attachment: ${attachment.filename}` : 'Attachment: none',
    `Submitted: ${new Date().toISOString()}${ip ? ` · IP ${ip}` : ''}`,
  ].join('\n');

  const htmlBody = `
  <div style="font-family:Arial,Helvetica,sans-serif;color:#172B3A;max-width:640px">
    <div style="background:#14283B;color:#fff;padding:18px 22px;border-bottom:3px solid #C89B6D">
      <strong style="font-size:16px">${kind === 'quote' ? 'New quotation request' : 'New website message'}</strong>
    </div>
    <table cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([k, l]) =>
            `<tr><td style="padding:10px 22px;border-bottom:1px solid #E2E8F0;color:#64748B;width:170px;vertical-align:top">${esc(l)}</td><td style="padding:10px 22px;border-bottom:1px solid #E2E8F0;white-space:pre-wrap">${esc(data[k])}</td></tr>`,
        )
        .join('')}
    </table>
    <p style="font-size:12px;color:#64748B;padding:12px 22px">${attachment ? `Attachment: ${esc(attachment.filename)}<br>` : ''}Submitted ${esc(new Date().toUTCString())}</p>
  </div>`;

  await getTransporter().sendMail({
    from: env.MAIL_FROM,
    to: env.MAIL_TO,
    replyTo: oneLine(data.email),
    subject,
    text: textBody,
    html: htmlBody,
    attachments: attachment ? [attachment] : [],
  });
}
