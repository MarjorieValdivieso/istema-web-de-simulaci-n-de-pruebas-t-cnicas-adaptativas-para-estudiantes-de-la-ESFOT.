import mongoose from "mongoose"
import Usuario from "../models/Usuario.js"
import { sendMailToRegister, sendMailToRecoveryPassword } from "../helpers/sendMail.js"
import { crearTokenJWT } from "../middlewares/JWT.js"

const registro = async (req, res) => {
    try {
        const { nombre, apellido, direccion, celular, carrera, semestre, email, password } = req.body

        if (!nombre || !apellido || !email || !password) {
            return res.status(400).json({ msg: "Lo sentimos, debes llenar todos los campos obligatorios" })
        }
        if (password.length < 6) {
            return res.status(400).json({ msg: "El password debe tener al menos 6 caracteres" })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const verificarEmailBDD = await Usuario.findOne({ email: emailNormalizado })
        if (verificarEmailBDD) {
            return res.status(400).json({ msg: "Lo sentimos, el email ya se encuentra registrado" })
        }

        const nuevoUsuario = new Usuario({
            nombre,
            apellido,
            direccion: direccion ?? null,
            celular: celular ?? null,
            carrera: carrera ?? null,
            semestre: semestre ?? null,
            email: emailNormalizado
        })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        const token = nuevoUsuario.createToken()
        await nuevoUsuario.save()
        await sendMailToRegister(emailNormalizado, token)

        return res.status(201).json({ msg: "Revisa tu correo electrónico para confirmar tu cuenta" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const confirmarMail = async (req, res) => {
    try {
        const { token } = req.params

        const usuarioBDD = await Usuario.findOne({ token })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "Token inválido o cuenta ya confirmada" })
        }

        usuarioBDD.token = null
        usuarioBDD.confirmEmail = true
        await usuarioBDD.save()

        return res.status(200).json({ msg: "Cuenta confirmada, ya puedes iniciar sesión" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ msg: "Debes llenar todos los campos" })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuarioBDD = await Usuario.findOne({ email: emailNormalizado })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "El usuario no se encuentra registrado" })
        }
        if (!usuarioBDD.status) {
            return res.status(403).json({ msg: "La cuenta está deshabilitada" })
        }
        if (!usuarioBDD.confirmEmail) {
            return res.status(403).json({ msg: "Debes confirmar tu cuenta antes de iniciar sesión" })
        }

        const verificarPassword = await usuarioBDD.matchPassword(password)
        if (!verificarPassword) {
            return res.status(401).json({ msg: "El password es incorrecto" })
        }

        const token = crearTokenJWT(usuarioBDD._id, usuarioBDD.rol)
        const { nombre, apellido, direccion, celular, carrera, semestre, nivelComplejidad, rol, _id } = usuarioBDD

        return res.status(200).json({
            token,
            nombre,
            apellido,
            direccion,
            celular,
            carrera,
            semestre,
            nivelComplejidad,
            rol,
            _id,
            email: usuarioBDD.email
        })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const recuperarPassword = async (req, res) => {
    try {
        const { email } = req.body

        if (!email) {
            return res.status(400).json({ msg: "Debes ingresar un correo electrónico" })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const usuarioBDD = await Usuario.findOne({ email: emailNormalizado })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "El usuario no se encuentra registrado" })
        }

        const token = usuarioBDD.createToken()
        await usuarioBDD.save()
        await sendMailToRecoveryPassword(emailNormalizado, token)

        return res.status(200).json({ msg: "Revisa tu correo electrónico para restablecer tu contraseña" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const comprobarTokenPassword = async (req, res) => {
    try {
        const { token } = req.params

        const usuarioBDD = await Usuario.findOne({ token })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "Token inválido" })
        }

        return res.status(200).json({ msg: "Token confirmado, ya puedes crear tu nuevo password" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const crearNuevoPassword = async (req, res) => {
    try {
        const { password, confirmPassword } = req.body
        const { token } = req.params

        if (!password || !confirmPassword) {
            return res.status(400).json({ msg: "Debes llenar todos los campos" })
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ msg: "Los passwords no coinciden" })
        }
        if (password.length < 6) {
            return res.status(400).json({ msg: "El password debe tener al menos 6 caracteres" })
        }

        const usuarioBDD = await Usuario.findOne({ token })
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "Token inválido" })
        }

        usuarioBDD.token = null
        usuarioBDD.password = await usuarioBDD.encryptPassword(password)
        await usuarioBDD.save()

        return res.status(200).json({ msg: "Password actualizado, ya puedes iniciar sesión" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const perfil = (req, res) => {
    const { token, confirmEmail, createdAt, updatedAt, __v, ...datosPerfil } = req.usuarioHeader
    return res.status(200).json(datosPerfil)
}

const actualizarPerfil = async (req, res) => {
    try {
        const idObjetivo = req.params.id || req.usuarioHeader._id.toString()
        const { nombre, apellido, direccion, celular, carrera, semestre, email } = req.body

        if (!mongoose.Types.ObjectId.isValid(idObjetivo)) {
            return res.status(400).json({ msg: "ID inválido" })
        }
        if (req.usuarioHeader._id.toString() !== idObjetivo) {
            return res.status(403).json({ msg: "Solo puedes editar tu propio perfil" })
        }

        const usuarioBDD = await Usuario.findById(idObjetivo)
        if (!usuarioBDD) {
            return res.status(404).json({ msg: "Usuario no encontrado" })
        }

        if (email) {
            const emailNormalizado = email.trim().toLowerCase()
            if (emailNormalizado !== usuarioBDD.email) {
                const verificarEmailBDD = await Usuario.findOne({ email: emailNormalizado })
                if (verificarEmailBDD) {
                    return res.status(400).json({ msg: "El email ya se encuentra registrado" })
                }
                usuarioBDD.email = emailNormalizado
            }
        }

        usuarioBDD.nombre = nombre ?? usuarioBDD.nombre
        usuarioBDD.apellido = apellido ?? usuarioBDD.apellido
        usuarioBDD.direccion = direccion ?? usuarioBDD.direccion
        usuarioBDD.celular = celular ?? usuarioBDD.celular
        usuarioBDD.carrera = carrera ?? usuarioBDD.carrera
        usuarioBDD.semestre = semestre === "" ? null : (semestre ?? usuarioBDD.semestre)
        await usuarioBDD.save()

        const { password, token, confirmEmail, createdAt, updatedAt, __v, ...datosPerfil } = usuarioBDD.toObject()
        return res.status(200).json(datosPerfil)
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const actualizarPassword = async (req, res) => {
    try {
        const { passwordactual, passwordnuevo } = req.body

        if (!passwordactual || !passwordnuevo) {
            return res.status(400).json({ msg: "Debes llenar todos los campos" })
        }
        if (passwordnuevo.length < 6) {
            return res.status(400).json({ msg: "El password nuevo debe tener al menos 6 caracteres" })
        }

        const usuarioBDD = await Usuario.findById(req.usuarioHeader._id)
        const verificarPassword = await usuarioBDD.matchPassword(passwordactual)
        if (!verificarPassword) {
            return res.status(400).json({ msg: "El password actual es incorrecto" })
        }

        usuarioBDD.password = await usuarioBDD.encryptPassword(passwordnuevo)
        await usuarioBDD.save()

        return res.status(200).json({ msg: "Password actualizado correctamente" })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const listarUsuarios = async (_req, res) => {
    try {
        const usuarios = await Usuario.find().select("-password -token").sort({ createdAt: -1 })
        return res.status(200).json(usuarios)
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const crearUsuario = async (req, res) => {
    try {
        if (!["docente", "admin"].includes(req.usuarioHeader.rol)) {
            return res.status(403).json({ msg: "No tienes permisos para registrar usuarios" })
        }

        const { nombre, apellido, direccion, celular, email, password, rol, carrera, semestre } = req.body
        if (!nombre || !apellido || !email || !password) {
            return res.status(400).json({ msg: "Completa los campos obligatorios" })
        }
        if (password.length < 6) {
            return res.status(400).json({ msg: "El password debe tener al menos 6 caracteres" })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const existe = await Usuario.findOne({ email: emailNormalizado })
        if (existe) {
            return res.status(400).json({ msg: "El correo ya está registrado" })
        }

        const nuevo = new Usuario({
            nombre,
            apellido,
            direccion: direccion ?? null,
            celular: celular ?? null,
            email: emailNormalizado,
            rol: rol || "estudiante",
            carrera: carrera ?? null,
            semestre: semestre === "" ? null : (semestre ?? null),
            confirmEmail: true
        })
        nuevo.password = await nuevo.encryptPassword(password)
        await nuevo.save()

        const { password: _, token: __, ...datos } = nuevo.toObject()
        return res.status(201).json({ msg: "Usuario creado correctamente", usuario: datos })
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

export {
    registro,
    confirmarMail,
    login,
    recuperarPassword,
    comprobarTokenPassword,
    crearNuevoPassword,
    perfil,
    actualizarPerfil,
    actualizarPassword,
    listarUsuarios,
    crearUsuario
}
