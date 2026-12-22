import mongoose from "mongoose"

const { Schema, model } = mongoose

const reactivoSchema = new Schema({
    codigo: { type: String, required: true, trim: true, unique: true },
    area: { type: String, required: true, trim: true },
    dificultad: {
        type: String,
        enum: ["Básico", "Intermedio", "Avanzado"],
        default: "Intermedio"
    },
    enunciado: { type: String, required: true, trim: true },
    opcionA: { type: String, required: true, trim: true },
    opcionB: { type: String, required: true, trim: true },
    opcionC: { type: String, required: true, trim: true },
    opcionD: { type: String, required: true, trim: true },
    respuestaCorrecta: {
        type: String,
        enum: ["A", "B", "C", "D"],
        required: true
    },
    explicacion: { type: String, trim: true, default: null },
    imagen: { type: String, trim: true, default: null },
    imagenID: { type: String, trim: true, default: null },
    estado: { type: Boolean, default: true },
    creadoPor: { type: Schema.Types.ObjectId, ref: "Usuario" }
}, { timestamps: true })

export default model("Reactivo", reactivoSchema)
