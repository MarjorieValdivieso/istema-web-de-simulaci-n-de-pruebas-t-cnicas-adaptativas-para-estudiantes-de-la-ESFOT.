import { useState } from "react"
import storeProfile from "../context/storeProfile"

const Chat = () => {
    const { user } = storeProfile()
    const [ingresado, setIngresado] = useState(false)
    const [nombreSala, setNombreSala] = useState(user?.nombre || "")
    const [mensaje, setMensaje] = useState("")
    const [mensajes, setMensajes] = useState([
        { autor: "Tutor ESFOT", texto: "Bienvenido a la sala de consultas técnicas. ¿En qué tema necesitas apoyo?" }
    ])

    const handleEntrar = (e) => {
        e.preventDefault()
        if (nombreSala.trim()) setIngresado(true)
    }

    const handleEnviar = (e) => {
        e.preventDefault()
        if (!mensaje.trim()) return
        setMensajes([...mensajes, { autor: nombreSala, texto: mensaje }])
        setMensaje("")
    }

    if (!ingresado) {
        return (
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs max-w-lg mx-auto mt-10">
                <h2 className="text-2xl font-black text-blue-950 mb-2">Sala de Soporte Académico</h2>
                <p className="text-sm text-gray-600 mb-6">Ingresa tu nombre o alias institucional para unirte al chat en tiempo real.</p>
                <form onSubmit={handleEntrar} className="flex flex-col sm:flex-row gap-3">
                    <input
                        type="text"
                        value={nombreSala}
                        onChange={(e) => setNombreSala(e.target.value)}
                        placeholder="Tu nombre completo"
                        className="flex-1 rounded-xl border border-gray-300 py-2.5 px-3 text-gray-700"
                    />
                    <button className="py-2.5 px-6 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition cursor-pointer">
                        Ingresar
                    </button>
                </form>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[70vh]">
            <div className="p-4 border-b border-slate-200 bg-blue-950 text-white rounded-t-2xl font-bold">
                Chat Técnico ESFOT — Conectado como {nombreSala}
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-slate-50">
                {mensajes.map((m, i) => (
                    <div key={i} className="bg-white p-3 rounded-xl border border-slate-200 max-w-md shadow-2xs">
                        <p className="text-xs font-bold text-blue-900">{m.autor}</p>
                        <p className="text-sm text-gray-700 mt-0.5">{m.texto}</p>
                    </div>
                ))}
            </div>

            <form onSubmit={handleEnviar} className="p-4 border-t border-slate-200 flex gap-3">
                <input
                    type="text"
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    placeholder="Escribe tu consulta técnica..."
                    className="flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-gray-700 focus:outline-none focus:border-blue-900"
                />
                <button className="px-6 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold transition cursor-pointer">
                    Enviar
                </button>
            </form>
        </div>
    )
}

export default Chat
