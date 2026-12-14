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
    actualizarPassword
} from "../controllers/usuario_controller.js"
import { verificarTokenJWT } from "../middlewares/JWT.js"

const router = Router()

router.post("/registro", registro)
router.get("/confirmar/:token", confirmarMail)
router.post("/login", login)
router.post("/recuperarpassword", recuperarPassword)
router.get("/recuperarpassword/:token", comprobarTokenPassword)
router.post("/nuevopassword/:token", crearNuevoPassword)

router.get("/perfil", verificarTokenJWT, perfil)
router.put("/usuario/actualizarpassword/:id", verificarTokenJWT, actualizarPassword)
router.put("/usuario/:id", verificarTokenJWT, actualizarPerfil)

export default router
