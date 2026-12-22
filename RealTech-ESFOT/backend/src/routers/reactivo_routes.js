import { Router } from "express"
import { registrarReactivo } from "../controllers/reactivo_controller.js"
import { verificarTokenJWT, verificarRol } from "../middlewares/JWT.js"

const router = Router()

router.post("/reactivo/registro", verificarTokenJWT, verificarRol("docente", "admin"), registrarReactivo)

export default router
