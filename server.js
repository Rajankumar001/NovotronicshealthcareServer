require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Nodemailer transporter using Gmail
const transporter = nodemailer.createTransport({
    service: 'gmail', // ✅ Use Gmail service directly
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS // App password if 2FA is on
    }
});

app.post('/send-email', async (req, res) => {
    const { name, email, mobileNumber, message } = req.body;

    if (!name || !email || !mobileNumber || !message) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    const mailOptions = {
        from: `"${name}" <${process.env.EMAIL_USER}>`,
        to: process.env.RECEIVING_EMAIL,
        subject: `New Contact: ${name}`,
        html: `
            <h4>New Message from ${name} </h4>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Mobile:</strong> ${mobileNumber}</p>
            <p><strong>Message:</strong><br/>${message}</p>
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        res.status(200).json({ message: 'I have recieved your mail ! will soon connect you 😊' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Email sending failed', error: error.message });
    }
});

app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
});
