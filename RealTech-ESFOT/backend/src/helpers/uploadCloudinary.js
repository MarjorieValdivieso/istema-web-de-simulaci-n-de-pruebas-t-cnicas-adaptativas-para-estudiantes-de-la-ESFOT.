import { v2 as cloudinary } from "cloudinary"
import fs from "fs/promises"

const subirImagenCloudinary = async (filePath, folder = "Reactivos") => {
    try {
        const { secure_url, public_id } = await cloudinary.uploader.upload(filePath, { folder })
        return { secure_url, public_id }
    } finally {
        await fs.unlink(filePath).catch(() => {})
    }
}

export default subirImagenCloudinary
