import {
     ICreateAccount,
     IHelpContact,
     IResetPassword,
     IResetPasswordByEmail,
} from '../types/emailTamplate';

/**
 * Brand settings. Set APP_NAME in .env to change the name shown in every email.
 * The layout is table-based with inline styles so it renders the same in Gmail,
 * Outlook and Apple Mail (no external images or fonts required).
 */
export const BRAND = {
     name: process.env.APP_NAME || 'Store',
     color: '#ea580c', // orange-600
     colorDark: '#c2410c', // orange-700
     soft: '#fff7ed', // orange-50
};

const FONT = `-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif`;

// user supplied text must never be injected into the HTML as-is
const esc = (v: unknown) =>
     String(v ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');

type LayoutOptions = {
     preheader: string; // grey preview text shown next to the subject in the inbox
     title: string;
     body: string;
     footerNote?: string;
};

const layout = ({ preheader, title, body, footerNote }: LayoutOptions) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="color-scheme" content="light" />
  <title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f5f4;font-family:${FONT};">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f4;">
    <tr>
      <td align="center" style="padding:32px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">
          <tr>
            <td align="center" style="padding:0 0 20px 0;">
              <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                <td style="width:36px;height:36px;background-color:${BRAND.color};border-radius:9px;text-align:center;font-size:18px;line-height:36px;color:#ffffff;font-weight:700;">${esc(BRAND.name.charAt(0).toUpperCase())}</td>
                <td style="padding-left:10px;font-size:18px;font-weight:700;color:#1c1917;letter-spacing:-0.2px;">${esc(BRAND.name)}</td>
              </tr></table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border:1px solid #e7e5e4;border-radius:14px;overflow:hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="height:4px;background-color:${BRAND.color};font-size:0;line-height:0;">&nbsp;</td></tr>
                <tr>
                  <td style="padding:36px 40px 32px 40px;font-family:${FONT};color:#44403c;">
                    <h1 style="margin:0 0 16px 0;font-size:22px;line-height:1.3;font-weight:700;color:#1c1917;">${esc(title)}</h1>
                    ${body}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td align="center" style="padding:22px 20px 0 20px;font-family:${FONT};font-size:12px;line-height:1.6;color:#a8a29e;">
              ${footerNote ? `<div style="margin-bottom:8px;">${footerNote}</div>` : ''}
              This is an automated message from ${esc(BRAND.name)}. Please do not reply to this email.<br />
              &copy; ${new Date().getFullYear()} ${esc(BRAND.name)}. All rights reserved.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

const p = (text: string, extra = '') =>
     `<p style="margin:0 0 16px 0;font-size:15px;line-height:1.65;color:#57534e;${extra}">${text}</p>`;

// one-time code shown as separated digits in a highlighted box
const otpBox = (otp: string | number) => {
     const digits = String(otp)
          .split('')
          .map(
               (d) =>
                    `<td style="width:44px;height:54px;background-color:#ffffff;border:1px solid #fdba74;border-radius:10px;text-align:center;font-size:28px;font-weight:700;color:${BRAND.colorDark};font-family:'Courier New',monospace;">${esc(d)}</td><td style="width:8px;font-size:0;">&nbsp;</td>`,
          )
          .join('');
     return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px 0;">
      <tr><td align="center" style="background-color:${BRAND.soft};border:1px solid #fed7aa;border-radius:12px;padding:22px 12px;">
        <div style="font-size:12px;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:${BRAND.colorDark};margin-bottom:12px;">Your verification code</div>
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>${digits}</tr></table>
        <div style="margin-top:14px;font-size:13px;color:#78716c;">Expires in <strong>3 minutes</strong></div>
      </td></tr></table>`;
};

const button = (href: string, label: string) =>
     `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px auto 22px auto;"><tr>
      <td align="center" style="background-color:${BRAND.color};border-radius:10px;">
        <a href="${esc(href)}" target="_blank" style="display:inline-block;padding:14px 32px;font-family:${FONT};font-size:15px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:10px;">${esc(label)}</a>
      </td></tr></table>`;

const notice = (text: string) =>
     `<div style="margin-top:6px;padding:14px 16px;background-color:#fafaf9;border-left:3px solid #d6d3d1;border-radius:6px;font-size:13px;line-height:1.6;color:#78716c;">${text}</div>`;

/* ------------------------------------------------------------------ */

const createAccount = (values: ICreateAccount) => ({
     to: values.email,
     subject: `Verify your account - ${BRAND.name}`,
     html: layout({
          preheader: `Your verification code is ${values.otp}. It expires in 3 minutes.`,
          title: `Welcome, ${values.name}!`, // layout() escapes the title
          body:
               p(
                    `Thanks for joining ${esc(BRAND.name)}. To finish creating your account, enter the verification code below in the app.`,
               ) +
               otpBox(values.otp) +
               notice(
                    `Never share this code with anyone. ${esc(BRAND.name)} will never ask you for it by phone or chat. If you did not create an account, you can safely ignore this email.`,
               ),
     }),
});

const resetPassword = (values: IResetPassword) => ({
     to: values.email,
     subject: `Your verification code - ${BRAND.name}`,
     html: layout({
          preheader: `Your one-time code is ${values.otp}. It expires in 3 minutes.`,
          title: 'Verify your identity',
          body:
               p(
                    `We received a request that needs verification. Use the one-time code below to continue.`,
               ) +
               otpBox(values.otp) +
               notice(
                    `If you didn't request this code, you can safely ignore this email - someone may have typed your address by mistake. Your account is still secure.`,
               ),
     }),
});

const resetPasswordByUrl = (values: IResetPasswordByEmail) => ({
     to: values.email,
     subject: `Reset your password - ${BRAND.name}`,
     html: layout({
          preheader: 'Use the secure link inside to choose a new password. It expires in 10 minutes.',
          title: 'Reset your password',
          body:
               p(
                    `We received a request to reset the password for your ${esc(BRAND.name)} account. Click the button below to choose a new one.`,
               ) +
               button(values.resetUrl, 'Reset password') +
               p(
                    `This link expires in <strong>10 minutes</strong> and can only be used once.`,
                    'text-align:center;font-size:13px;color:#78716c;',
               ) +
               notice(
                    `If the button doesn't work, copy and paste this link into your browser:<br /><a href="${esc(values.resetUrl)}" style="color:${BRAND.colorDark};word-break:break-all;">${esc(values.resetUrl)}</a><br /><br />Didn't ask for this? You can ignore this email and your password will stay the same.`,
               ),
     }),
});

const contactFormTemplate = (values: IHelpContact) => ({
     to: values.email,
     subject: `We received your message - ${BRAND.name}`,
     html: layout({
          preheader: 'Thanks for contacting us. Our team will get back to you shortly.',
          title: 'Thanks for reaching out',
          body:
               p(`Hello ${esc(values.name)},`) +
               p(
                    `We have received your message and our support team will get back to you as soon as possible. Here is a copy of what you sent:`,
               ) +
               `<div style="margin:0 0 20px 0;padding:16px 18px;background-color:${BRAND.soft};border:1px solid #fed7aa;border-radius:10px;font-size:15px;line-height:1.6;color:#44403c;white-space:pre-wrap;">${esc(values.message)}</div>` +
               `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#57534e;border-top:1px solid #e7e5e4;">
                  <tr><td style="padding:12px 0;width:90px;color:#a8a29e;border-bottom:1px solid #f5f5f4;">Email</td><td style="padding:12px 0;border-bottom:1px solid #f5f5f4;">${esc(values.email)}</td></tr>
                  <tr><td style="padding:12px 0;color:#a8a29e;">Phone</td><td style="padding:12px 0;">${esc(values.phone || '-')}</td></tr>
                </table>`,
     }),
});

export const emailTemplate = {
     createAccount,
     resetPassword,
     resetPasswordByUrl,
     contactFormTemplate,
};
