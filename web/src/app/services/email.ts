'use server';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vu784512000@gmail.com",
    pass: "mjyf gtna tjyl gjns"
  }
});

export const sendVerifyEmail = async (toEmail: string, code: string) => {
  await transporter.sendMail({
    from: '"Novaria" <vu784512000@gmail.com>',
    to: toEmail,
    subject: "Mã xác minh tài khoản",
    text: `Mã xác minh của bạn là: ${code}`,
    html: `<p>Mã xác minh của bạn là:</p>
           <h2 style="font-size: 22px">${code}</h2>`
  });
};
