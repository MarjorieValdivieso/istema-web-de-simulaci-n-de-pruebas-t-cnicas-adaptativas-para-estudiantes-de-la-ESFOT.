import jwt from "jsonwebtoken"
import Usuario from "../models/Usuario.js"

const crearTokenJWT = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

const verificarTokenJWT = async (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization) return res.status(401).json({ msg: "Acceso denegado: token no enviado" })

    try {
        const token = authorization.split(" ")[1]
        const { id } = jwt.verify(token, process.env.JWT_SECRET)
        const usuarioBDD = await Usuario.findById(id).select("-password").lean()
        if (!usuarioBDD) return res.status(401).json({ msg: "Usuario no encontrado" })
        if (!usuarioBDD.status) return res.status(403).json({ msg: "Cuenta deshabilitada" })
        req.usuarioHeader = usuarioBDD
        next()
    } catch (error) {
        return res.status(401).json({ msg: "Token inválido o expirado" })
    }
}

const verificarRol = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.usuarioHeader.rol)) {
            return res.status(403).json({ msg: "Acceso denegado: rol no autorizado" })
        }
        next()
    }
}

export { crearTokenJWT, verificarTokenJWT, verificarRol }
