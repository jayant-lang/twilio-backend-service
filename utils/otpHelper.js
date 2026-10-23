const twilio = require('twilio');
require('dotenv').config();

const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

const sendOTP = async (toPhone, otp) => {
  try {
    const message = await client.messages.create({
      body: `Your OTP Code is: ${otp}`,
      from: process.env.TWILIO_PHONE_NUMBER,
      to: toPhone,
    });
    return message.sid;
  } catch (error) {
    console.error('Error sending OTP:', error);
    throw error;
  }
};

module.exports = { sendOTP };
