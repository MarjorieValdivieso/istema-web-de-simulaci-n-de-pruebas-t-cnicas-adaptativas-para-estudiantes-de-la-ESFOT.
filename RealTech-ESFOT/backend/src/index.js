import "dotenv/config"
import app from "./server.js"
import connection from "./database.js"

const startServer = async () => {
    try {
        await connection()
        app.listen(app.get("port"), () => console.log("Server on", app.get("port")))
    } catch (error) {
        console.log(error)
        process.exit(1)
    }
}

startServer()