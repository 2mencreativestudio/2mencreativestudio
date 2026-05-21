const nodemailer = require('nodemailer');

const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const safeHeader = (value = '') => String(value).replace(/[\r\n]+/g, ' ').trim();

// Create reusable transporter
let transporter;
try {
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
        transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT, 10) || 587,
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS
            }
        });
    }
} catch (err) {
    console.error('Email Config: Failed to create transporter', err);
}

// Verify transporter configuration
if (transporter) {
    transporter.verify((error, success) => {
        if (error) {
            console.error('❌ Email transporter error:', error);
        } else {
            console.log('✅ Email server is ready to send messages');
        }
    });
}

/**
 * Send contact form notification to admin
 * @param {Object} formData - Contact form submission data
 */
const sendContactNotification = async (formData) => {
    if (!transporter) throw new Error('Email transporter not initialized');

    const { name, email, phone, service_interest, message } = formData;
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(phone || 'Not provided');
    const safeServiceInterest = escapeHtml(service_interest || 'Not specified');
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');

    const mailOptions = {
        from: process.env.EMAIL_FROM,
        to: process.env.ADMIN_EMAIL,
        subject: `New Contact Form Submission from ${safeHeader(name)}`,
        text: [
            'New Contact Form Submission',
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || 'Not provided'}`,
            `Service Interest: ${service_interest || 'Not specified'}`,
            '',
            message
        ].join('\n'),
        html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <p><strong>Service Interest:</strong> ${safeServiceInterest}</p>
      <p><strong>Message:</strong><br>${safeMessage}</p>
    `
    };

    return await transporter.sendMail(mailOptions);
};

module.exports = {
    transporter,
    sendContactNotification
};
