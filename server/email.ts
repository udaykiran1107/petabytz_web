import nodemailer from 'nodemailer';

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export interface ContactEmailData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

// Create transporter - will use environment variables or defaults
const createTransporter = () => {
  // For development, use a test account or console logging
  if (process.env.NODE_ENV === 'development' && !process.env.SMTP_HOST) {
    console.log('📧 Email service running in development mode (console only)');
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

export async function sendContactEmail(data: ContactEmailData): Promise<boolean> {
  const transporter = createTransporter();

  const emailContent = `
New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Company: ${data.company || 'Not provided'}

Message:
${data.message}

---
Sent from PetaBytz Technologies Website
  `.trim();

  const mailOptions = {
    from: process.env.SMTP_USER || 'noreply@petabytz.com',
    to: 'info@petabytz.com',
    subject: `New Contact Form Submission from ${data.name}`,
    text: emailContent,
    replyTo: data.email,
  };

  // In development without SMTP, just log to console
  if (!transporter) {
    console.log('\n📧 ===== EMAIL (Development Mode) =====');
    console.log(`To: ${mailOptions.to}`);
    console.log(`From: ${mailOptions.from}`);
    console.log(`Subject: ${mailOptions.subject}`);
    console.log(`Reply-To: ${mailOptions.replyTo}`);
    console.log('\nContent:');
    console.log(emailContent);
    console.log('=====================================\n');
    return true;
  }

  try {
    await transporter.sendMail(mailOptions);
    console.log(`✅ Email sent successfully to info@petabytz.com`);
    return true;
  } catch (error) {
    console.error('❌ Failed to send email:', error);
    return false;
  }
}
