const transporter = require("../config/mailer");

exports.sendConfirmationEmail = (to, name) => {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Order Confirmation - InkNest",
    text: `Hi ${name},\n\nThank you for placing your order with InkNest! We'll begin processing it shortly.`,
  });
};
