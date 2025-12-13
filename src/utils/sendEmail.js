const transporter = require("./transporter");

async function sendVerificationEmail(to, token) {
  const verificationUrl = `${process.env.FRONTEND_URL}/verify/${token}`;

  const htmlContent = `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    
    <header style="background-color: #2563eb; padding: 30px 20px; text-align: center; color: white;">
      <h1 style="margin: 0; font-size: 28px;">JobFinder</h1>
    </header>

    <main style="padding: 40px 20px; background: #f9f9f9; text-align: center;">
      <h2 style="color: #333;">Welcome to JobFinder!</h2>
      <p style="font-size: 16px; color: #555;">
        Thanks for creating an account. Before you start applying for jobs, please verify your email address by clicking the button below.
      </p>

      <p style="margin: 40px 0;">
        <a 
          href="${verificationUrl}"
          target="_blank"
          style="
            background-color: #2563eb;
            color: white;
            padding: 16px 32px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            font-size: 18px;
            display: inline-block;
            box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
          "
        >
          Verify Email Address
        </a>
      </p>

      <p style="color: #777; font-size: 14px;">
        If the button doesn't work, copy and paste this link into your browser:<br/>
        <a href="${verificationUrl}" style="color: #2563eb;">${verificationUrl}</a>
      </p>
    </main>

    <footer style="text-align: center; padding: 20px; background: #333; color: #aaa; font-size: 12px;">
      &copy; ${new Date().getFullYear()} JobFinder. All rights reserved.
    </footer>
  </div>
  `;

  const mailOptions = {
    from: `"JobFinder" <${process.env.SMTP_EMAIL}>`,
    to,
    subject: "Verify Your JobFinder Account",
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Verification email sent to:", to);
  } catch (error) {
    console.error("Email send failed:", error);
    throw error;
  }
}



async function sendForgotPasswordEmail(to, token) {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${token}`;

  const htmlContent = `
  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    
    <header style="background-color: #2563eb; padding: 30px 20px; text-align: center; color: white;">
      <h1 style="margin: 0; font-size: 28px;">JobFinder</h1>
    </header>

    <main style="padding: 40px 20px; background: #f9f9f9; text-align: center;">
      <h2 style="color: #333;">Forgot Your Password?</h2>
      <p style="font-size: 16px; color: #555;">
        We received a request to reset your password. Please click the button below to reset your password.
      </p>

      <p style="margin: 40px 0;">
        <a 
          href="${resetUrl}"
          target="_blank"
          style="
            background-color: #2563eb;
            color: white;
            padding: 16px 32px;
            text-decoration: none;
            border-radius: 8px;
            font-weight: bold;
            font-size: 18px;
            display: inline-block;
            box-shadow: 0 4px 15px rgba(37, 99, 235, 0.4);
          "
        >
          Reset Password
        </a>
      </p>

      <p style="color: #777; font-size: 14px;">
        If the button doesn't work, copy and paste this link into your browser:<br/>
        <a href="${resetUrl}" style="color: #2563eb;">${resetUrl}</a>
      </p>
    </main>

    <footer style="text-align: center; padding: 20px; background: #333; color: #aaa; font-size: 12px;">
      &copy; ${new Date().getFullYear()} JobFinder. All rights reserved.
    </footer>
  </div>
  `;

  const mailOptions = {
    from: `"JobFinder" <${process.env.SMTP_EMAIL}>`,
    to,
    subject: "Reset Your JobFinder Password",
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Password reset email sent to:", to);
  } catch (error) {
    console.error("Failed to send email:", error);
    throw error;
  }
}



module.exports = {sendVerificationEmail, sendForgotPasswordEmail};