import mongoose from "mongoose"
import bcrypt from "bcryptjs"
import { randomBytes } from "node:crypto"

const { Schema, model } = mongoose

const usuarioSchema = new Schema({
    nombre: { type: String, required: true, trim: true },
    apellido: { type: String, required: true, trim: true },
    direccion: { type: String, trim: true, default: null },
    celular: { type: String, trim: true, default: null },
    carrera: { type: String, trim: true, default: null },
    semestre: { type: Number, min: 1, max: 6, default: null },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    nivelComplejidad: {
        type: String,
        enum: ["basico", "intermedio", "avanzado"],
        default: "basico"
    },
    rol: {
        type: String,
        enum: ["estudiante", "docente", "admin"],
        default: "estudiante"
    },
    status: { type: Boolean, default: true },
    token: { type: String, default: null },
    confirmEmail: { type: Boolean, default: false }
}, { timestamps: true })

usuarioSchema.methods.encryptPassword = async function (passwordUser) {
    const salt = await bcrypt.genSalt(10)
    return await bcrypt.hash(passwordUser, salt)
}

usuarioSchema.methods.matchPassword = async function (passwordUser) {
    return await bcrypt.compare(passwordUser, this.password)
}

usuarioSchema.methods.createToken = function () {
    const tokenGenerado = randomBytes(16).toString("hex")
    this.token = tokenGenerado
    return tokenGenerado
}

export default model("Usuario", usuarioSchema)
