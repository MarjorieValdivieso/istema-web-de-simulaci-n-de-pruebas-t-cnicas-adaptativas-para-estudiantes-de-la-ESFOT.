import { Router } from "express"
import {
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
} from "../controllers/usuario_controller.js"
import { verificarTokenJWT, verificarRol } from "../middlewares/JWT.js"

const router = Router()

router.post("/registro", registro)
router.get("/confirmar/:token", confirmarMail)
router.post("/login", login)
router.post("/recuperarpassword", recuperarPassword)
router.get("/recuperarpassword/:token", comprobarTokenPassword)
router.post("/nuevopassword/:token", crearNuevoPassword)

router.get("/perfil", verificarTokenJWT, perfil)
router.put("/perfil", verificarTokenJWT, actualizarPerfil)
router.put("/usuario/actualizarpassword/:id", verificarTokenJWT, actualizarPassword)

router.get("/usuarios", verificarTokenJWT, verificarRol("docente", "admin"), listarUsuarios)
router.post("/usuarios", verificarTokenJWT, verificarRol("docente", "admin"), crearUsuario)

export default router
