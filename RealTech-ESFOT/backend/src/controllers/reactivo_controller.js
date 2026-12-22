import Reactivo from "../models/Reactivo.js"
import subirImagenCloudinary from "../helpers/uploadCloudinary.js"

const registrarReactivo = async (req, res) => {
    try {
        const { codigo, area, dificultad, enunciado, opcionA, opcionB, opcionC, opcionD, respuestaCorrecta, explicacion } = req.body

        if (!codigo || !area || !enunciado || !opcionA || !opcionB || !opcionC || !opcionD || !respuestaCorrecta) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos obligatorios" })
        }

        const verificarCodigoBDD = await Reactivo.findOne({ codigo })
        if (verificarCodigoBDD) {
            return res.status(400).json({ msg: "El código del reactivo ya se encuentra registrado" })
        }

        const nuevoReactivo = new Reactivo({
            codigo,
            area,
            dificultad,
            enunciado,
            opcionA,
            opcionB,
            opcionC,
            opcionD,
            respuestaCorrecta,
            explicacion,
            creadoPor: req.usuarioHeader._id
        })

        if (req.files?.imagen) {
            const { secure_url, public_id } = await subirImagenCloudinary(req.files.imagen.tempFilePath)
            nuevoReactivo.imagen = secure_url
            nuevoReactivo.imagenID = public_id
        }

        await nuevoReactivo.save()

        return res.status(201).json({ msg: "Reactivo registrado correctamente" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const listarReactivos = async (_req, res) => {
    try {
        const reactivos = await Reactivo.find()
            .populate("creadoPor", "nombre apellido rol")
            .sort({ createdAt: -1 })
        return res.status(200).json(reactivos)
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

export { registrarReactivo, listarReactivos }
