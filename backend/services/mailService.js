const nodemailer = require('nodemailer');

let transporter = null;

const getTransporter = () => {
  if (transporter) return transporter;
  const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) return null;
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
  });
  return transporter;
};

const sendSummaryEmail = async ({ subject, text }) => {
  const mailer = getTransporter();
  if (!mailer) {
    const error = new Error('Email is not configured (missing GMAIL_USER/GMAIL_APP_PASSWORD).');
    error.code = 'EMAIL_NOT_CONFIGURED';
    throw error;
  }

  const to = process.env.CONSULTANT_EMAIL || 'javaxnetstar@gmail.com';
  await mailer.sendMail({ from: process.env.GMAIL_USER, to, subject, text });
};

module.exports = { sendSummaryEmail };
