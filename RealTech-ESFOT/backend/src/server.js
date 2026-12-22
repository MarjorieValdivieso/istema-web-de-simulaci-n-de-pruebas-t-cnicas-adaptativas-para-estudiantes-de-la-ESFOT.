import os from "node:os"
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import fileUpload from "express-fileupload"
import { v2 as cloudinary } from "cloudinary"

import routerUsuarios from "./routers/usuario_routes.js"
import routerReactivos from "./routers/reactivo_routes.js"

const app = express()

dotenv.config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

app.use(express.json())
app.use(cors())
app.use(fileUpload({ useTempFiles: true, tempFileDir: os.tmpdir() }))

app.set("port", process.env.PORT || 3000)

app.get("/", (req, res) => res.status(200).json({ msg: "Bienvenido a la API de RealTech-ESFOT" }))

app.use("/api", routerUsuarios)
app.use("/api", routerReactivos)

app.use((req, res) => res.status(404).json({ msg: "Endpoint no encontrado" }))

export default app
