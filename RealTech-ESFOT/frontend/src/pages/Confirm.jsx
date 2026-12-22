import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'
import { useFetch } from '../hooks/useFetch'

export const Confirm = () => {
    const { fetchDataBackend } = useFetch()
    const { token } = useParams()
    const [estado, setEstado] = useState("cargando")
    const checked = useRef(false)

    // Confirma la cuenta una sola vez
    useEffect(() => {
        if (checked.current) return
        checked.current = true
        const verifyToken = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/confirmar/${token}`
            const response = await fetchDataBackend(url)
            setEstado(response ? "ok" : "error")
        }
        verifyToken()
    }, [])

    const titulo = { cargando: "Verificando...", ok: "Cuenta Verificada", error: "No se pudo verificar" }[estado]
    const mensaje = {
        cargando: "Estamos confirmando tu correo.",
        ok: "Tu correo ha sido confirmado. Ya puedes iniciar sesión.",
        error: "El enlace no es válido, ya fue usado o hubo un problema de conexión."
    }[estado]

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-md border border-slate-200 max-w-md w-full text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 text-blue-900 flex items-center justify-center mb-6">
                    {estado === "error" ? <FaTimesCircle size={44} /> : <FaCheckCircle size={44} />}
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-blue-950">{titulo}</h1>
                <p className="text-gray-600 mt-3 text-sm md:text-base">
                    {mensaje}
                </p>
                <Link
                    to="/login"
                    className="mt-8 block w-full py-3 px-6 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition shadow-sm"
                >
                    Iniciar Sesión
                </Link>
            </div>
        </div>
    )
}
