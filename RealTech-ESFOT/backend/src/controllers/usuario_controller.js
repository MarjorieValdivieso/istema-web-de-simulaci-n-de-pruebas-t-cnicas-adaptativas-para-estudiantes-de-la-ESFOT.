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
            direccion,
            celular,
            carrera,
            semestre: semestre === "" ? null : semestre,
            email: emailNormalizado
        })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        const token = nuevoUsuario.createToken()
        await nuevoUsuario.save()

        try {
            await sendMailToRegister(emailNormalizado, token)
        } catch (mailError) {
            console.error("Error enviando correo de confirmación:", mailError.message)
        }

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

        try {
            await sendMailToRecoveryPassword(emailNormalizado, token)
        } catch (mailError) {
            console.error("Error enviando correo de recuperación:", mailError.message)
        }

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
        const { nombre, apellido, direccion, celular, carrera, semestre, email } = req.body

        if (nombre === "" || apellido === "" || email === "") {
            return res.status(400).json({ msg: "Nombre, apellido y correo son obligatorios" })
        }

        const usuarioBDD = await Usuario.findById(req.usuarioHeader._id)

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
        if (semestre !== undefined) usuarioBDD.semestre = semestre === "" ? null : semestre
        await usuarioBDD.save()

        const { password, token, confirmEmail, createdAt, updatedAt, __v, ...datosPerfil } = usuarioBDD.toObject()
        return res.status(200).json({ msg: "Perfil actualizado correctamente", usuario: datosPerfil })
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

const listarUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuario.find().select("-password -token").sort({ createdAt: -1 })
        return res.status(200).json(usuarios)
    } catch (error) {
        return res.status(500).json({ msg: `Error en el servidor - ${error}` })
    }
}

const crearUsuario = async (req, res) => {
    try {
        const { nombre, apellido, direccion, celular, carrera, semestre, email, password, rol } = req.body

        if (!nombre || !apellido || !email || !password) {
            return res.status(400).json({ msg: "Completa los campos obligatorios" })
        }
        if (password.length < 6) {
            return res.status(400).json({ msg: "El password debe tener al menos 6 caracteres" })
        }

        const rolNuevo = rol || "estudiante"
        if (!["estudiante", "docente", "admin"].includes(rolNuevo)) {
            return res.status(400).json({ msg: "Rol inválido" })
        }
        if (rolNuevo !== "estudiante" && req.usuarioHeader.rol !== "admin") {
            return res.status(403).json({ msg: "Solo un administrador puede crear docentes o administradores" })
        }

        const emailNormalizado = email.trim().toLowerCase()
        const verificarEmailBDD = await Usuario.findOne({ email: emailNormalizado })
        if (verificarEmailBDD) {
            return res.status(400).json({ msg: "El correo ya está registrado" })
        }

        const nuevoUsuario = new Usuario({
            nombre,
            apellido,
            direccion,
            celular,
            carrera,
            semestre: semestre === "" ? null : semestre,
            email: emailNormalizado,
            rol: rolNuevo,
            confirmEmail: true
        })
        nuevoUsuario.password = await nuevoUsuario.encryptPassword(password)
        await nuevoUsuario.save()

        return res.status(201).json({ msg: "Usuario creado correctamente" })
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
