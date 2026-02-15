import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendPasswordResetEmail = async (
  to: string,
  resetToken: string,
  resetUrl: string
): Promise<void> => {
  const mailOptions = {
    from: `"${process.env.FROM_NAME || 'Alpha Capital'}" <${process.env.FROM_EMAIL || 'noreply@alphacapital.com'}>`,
    to,
    subject: 'Reset Password - Alpha Capital',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #A67C52; margin: 0;">Alpha Capital</h1>
          <p style="color: #666; margin-top: 10px;">Manajemen Keuangan Pribadi</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 10px;">
          <h2 style="color: #333; margin-top: 0;">Reset Password</h2>
          <p style="color: #666; line-height: 1.6;">
            Anda menerima email ini karena Anda (atau seseorang) meminta reset password untuk akun Alpha Capital Anda.
          </p>
          <p style="color: #666; line-height: 1.6;">
            Klik tombol di bawah ini untuk mereset password Anda:
          </p>
          
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}?token=${resetToken}" 
               style="background: #A67C52; color: white; padding: 15px 30px; text-decoration: none; border-radius: 5px; display: inline-block; font-weight: bold;">
              Reset Password
            </a>
          </div>
          
          <p style="color: #999; font-size: 14px; line-height: 1.6;">
            Jika Anda tidak meminta reset password, abaikan email ini. Link ini akan expired dalam 1 jam.
          </p>
          
          <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
            Alpha Capital &copy; 2026 - Powered by Rose Alpha
          </p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

export const sendWelcomeEmail = async (to: string): Promise<void> => {
  const mailOptions = {
    from: `"${process.env.FROM_NAME || 'Alpha Capital'}" <${process.env.FROM_EMAIL || 'noreply@alphacapital.com'}>`,
    to,
    subject: 'Selamat Datang di Alpha Capital',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #A67C52; margin: 0;">Alpha Capital</h1>
          <p style="color: #666; margin-top: 10px;">Manajemen Keuangan Pribadi</p>
        </div>
        
        <div style="background: #f9f9f9; padding: 30px; border-radius: 10px;">
          <h2 style="color: #333; margin-top: 0;">Selamat Datang!</h2>
          <p style="color: #666; line-height: 1.6;">
            Terima kasih telah bergabung dengan Alpha Capital. Kami siap membantu Anda mengelola keuangan pribadi dengan lebih baik.
          </p>
          <p style="color: #666; line-height: 1.6;">
            Dengan Alpha Capital, Anda dapat:
          </p>
          <ul style="color: #666; line-height: 1.8;">
            <li>Mencatat pemasukan dan pengeluaran</li>
            <li>Melihat laporan keuangan</li>
            <li>Menggunakan kalender interaktif</li>
            <li>Mengekspor data ke CSV</li>
          </ul>
          
          <p style="color: #999; font-size: 12px; margin-top: 30px; border-top: 1px solid #ddd; padding-top: 20px;">
            Alpha Capital &copy; 2026 - Powered by Rose Alpha
          </p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};
