import mongoose from "mongoose"

mongoose.set("sanitizeFilter", true)

const connection = async () => {
    const { connection } = await mongoose.connect(process.env.MONGODB_URI_LOCAL)
    console.log(`Database is connected on ${connection.host} - ${connection.port}`)
}

export default connection
