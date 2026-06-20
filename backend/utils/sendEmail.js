import nodemailer from 'nodemailer';

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Send an email
 * @param {{ to: string, subject: string, html: string }} options
 */
export const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();
  await transporter.sendMail({
    from: process.env.SMTP_FROM,
    to,
    subject,
    html,
  });
};

/**
 * Build the email verification HTML template
 */
export const verificationEmailTemplate = (name, verifyUrl) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { font-family: 'Inter', Arial, sans-serif; background: #F8F9FA; margin: 0; padding: 0; }
    .wrapper { max-width: 560px; margin: 40px auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
    .header { background: #1A1A2E; padding: 32px; text-align: center; }
    .logo { font-size: 28px; font-weight: 800; color: #F4A261; letter-spacing: -1px; }
    .logo span { color: #52B788; }
    .body { padding: 40px 32px; }
    h1 { color: #2D3436; font-size: 22px; margin: 0 0 12px; }
    p { color: #636e72; line-height: 1.7; font-size: 15px; }
    .btn { display: inline-block; margin: 24px 0; background: #F4A261; color: #fff; text-decoration: none; padding: 14px 32px; border-radius: 10px; font-weight: 700; font-size: 15px; }
    .footer { background: #F8F9FA; padding: 20px 32px; text-align: center; font-size: 13px; color: #b2bec3; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">Nex<span>Mart</span></div>
    </div>
    <div class="body">
      <h1>Hey ${name}, verify your email 👋</h1>
      <p>Thanks for signing up! Click the button below to verify your email address and activate your account.</p>
      <a href="${verifyUrl}" class="btn">Verify My Email</a>
      <p>This link expires in <strong>24 hours</strong>. If you didn't create an account, you can safely ignore this email.</p>
    </div>
    <div class="footer">© ${new Date().getFullYear()} NexMart. All rights reserved.</div>
  </div>
</body>
</html>
`;
