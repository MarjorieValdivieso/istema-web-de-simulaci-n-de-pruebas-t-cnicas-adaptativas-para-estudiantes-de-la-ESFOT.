import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const transporter = nodemailer.createTransport({
    host: process.env.HOST_MAILTRAP,
    port: Number(process.env.PORT_MAILTRAP) || 587,
    secure: Number(process.env.PORT_MAILTRAP) === 465,
    auth: {
        user: process.env.USER_MAILTRAP,
        pass: process.env.PASS_MAILTRAP,
    },
})

const sendMail = async (to, subject, html) => {
    const info = await transporter.sendMail({
        from: `"RealTech-ESFOT" <${process.env.USER_MAILTRAP}>`,
        to,
        subject,
        html,
    })
    console.log("Email enviado:", info.messageId)
}

export default sendMail
