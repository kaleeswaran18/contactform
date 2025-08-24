import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

// 📩 Contact API
app.post("/send-email", async (req, res) => {
  const { name, email, message,subject } = req.body;

  if (!name || !email || !message||subject) {
    return res.status(400).json({ error: "Name, email, and message are required" });
  }

  try {
    // Gmail transporter
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "infobetterthis@gmail.com",   // உங்கள் Gmail
        pass: "hxtfangnkvadwohl",         // App Password
      },
    });

    // 1️⃣ Mail to YOU (BetterThis inbox)
    await transporter.sendMail({
      from: `"${name}" <${email}>`,
      to: "infobetterthis@gmail.com",
      subject:`${subject}`,
      text: `
      You have received a new message from BetterThis website:

      Name: ${name}
      Email: ${email}
      Message: ${message}

      ------------------------------
      Best regards,
      BetterThis Website Mailer
      `,
    });

    // 2️⃣ Auto reply to USER
    await transporter.sendMail({
      from: '"BetterThis" <infobetterthis>',
      to: email,
      subject: "Thanks for contacting BetterThis!",
      text: `Hi ${name},

Thanks for reaching out to BetterThis. We have received your message:

"${message}"

Our team will get in touch with you shortly.

Best regards,
B. Kaleeswaran
CEO, BetterThis 🚀
      `,
    });

    console.log("✅ Mail sent to admin and auto reply sent to user");
    res.status(200).json({ message: "Email sent successfully to admin and user" });
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: "Failed to send email", details: err.message });
  }
});

// 🚀 Start server
app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
