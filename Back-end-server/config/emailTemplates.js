const wrapEmailLayout = ({ title, subtitle, bodyHtml }) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table width="100%" cellspacing="0" cellpadding="0" border="0" style="padding:32px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:540px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 10px 25px rgba(15,23,42,0.06);">
          <tr>
            <td style="background:linear-gradient(135deg,#0f766e 0%,#4f46e5 100%);padding:28px 32px;text-align:left;">
              <div style="font-size:20px;font-weight:700;color:#ffffff;letter-spacing:0.4px;">Mithaq &bull; ميثاق</div>
              <div style="font-size:13px;color:#ccfbf1;margin-top:4px;">${subtitle}</div>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
              Mithaq Identity Platform &bull; If you didn't request this email, you can safely ignore it.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export const WELCOME_TEMPLATE = wrapEmailLayout({
  title: "Welcome to Mithaq",
  subtitle: "Trusted Identity & Account Security",
  bodyHtml: `
    <h2 style="margin:0 0 12px;font-size:20px;color:#0f172a;">Welcome, {{username}}!</h2>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
      Your account (<strong style="color:#0f766e;">{{email}}</strong>) has been created on Mithaq.
      You can now verify your email address and manage your profile securely.
    </p>
    <p style="margin:0;font-size:14px;color:#64748b;">Thank you for joining us.</p>
  `,
});

export const EMAIL_VERIFY_TEMPLATE = wrapEmailLayout({
  title: "Verify Your Email - Mithaq",
  subtitle: "Email Verification Code",
  bodyHtml: `
    <h2 style="margin:0 0 12px;font-size:20px;color:#0f172a;">Verify your email address</h2>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
      Hello <strong>{{username}}</strong>, enter the 6-digit verification code below to confirm your email (<strong style="color:#0f766e;">{{email}}</strong>):
    </p>
    <div style="margin:24px 0;padding:18px;background-color:#f0fdfa;border:1px dashed #0d9488;border-radius:12px;text-align:center;">
      <span style="font-size:32px;font-weight:700;letter-spacing:8px;color:#0f766e;">{{otp}}</span>
    </div>
    <p style="margin:0;font-size:13px;color:#64748b;">This verification code expires in 15 minutes.</p>
  `,
});

export const PASSWORD_RESET_TEMPLATE = wrapEmailLayout({
  title: "Reset Your Password - Mithaq",
  subtitle: "Password Recovery Code",
  bodyHtml: `
    <h2 style="margin:0 0 12px;font-size:20px;color:#0f172a;">Password reset request</h2>
    <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#334155;">
      Hello <strong>{{username}}</strong>, we received a request to reset the password for <strong style="color:#4f46e5;">{{email}}</strong>. Use this code to continue:
    </p>
    <div style="margin:24px 0;padding:18px;background-color:#eef2ff;border:1px dashed #4f46e5;border-radius:12px;text-align:center;">
      <span style="font-size:32px;font-weight:700;letter-spacing:8px;color:#4338ca;">{{otp}}</span>
    </div>
    <p style="margin:0;font-size:13px;color:#64748b;">This code expires in 15 minutes. If you didn't ask for a reset, ignore this message.</p>
  `,
});
