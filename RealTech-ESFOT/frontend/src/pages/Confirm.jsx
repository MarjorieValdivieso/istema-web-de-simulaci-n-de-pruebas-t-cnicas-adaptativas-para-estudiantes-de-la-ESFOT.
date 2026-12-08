import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { useFetch } from '../hooks/useFetch'
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa'

export const Confirm = () => {
    const { token } = useParams()
    const { fetchDataBackend } = useFetch()
    const [status, setStatus] = useState("loading") // loading | ok | error
    const called = useRef(false)

    useEffect(() => {
        if (called.current) return
        called.current = true
        const confirmAccount = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/confirmar/${token}`
            const response = await fetchDataBackend(url, null, "GET")
            setStatus(response ? "ok" : "error")
        }
        confirmAccount()
    }, [])

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-slate-50 px-4">
            
            {/* Icono o Imagen de éxito */}
            <div className="mb-6 text-blue-900">
                {status === "error"
                    ? <FaTimesCircle className="text-8xl text-red-700" />
                    : <FaCheckCircle className="text-8xl" />}
            </div>

            <div className="flex flex-col items-center justify-center max-w-md text-center bg-white p-8 rounded-2xl shadow-md border border-gray-100 w-full">
                <p className="text-3xl md:text-4xl font-extrabold text-blue-950 mt-4">
                    {status === "loading" && "Confirmando cuenta..."}
                    {status === "ok" && "¡Cuenta Confirmada!"}
                    {status === "error" && "No se pudo confirmar"}
                </p>
                
                <p className="text-gray-600 mt-4 text-base">
                    {status === "error"
                        ? "El enlace es inválido o la cuenta ya fue confirmada. Intenta iniciar sesión."
                        : "Tu correo ha sido verificado con éxito. Ya puedes acceder al sistema de simulaciones adaptativas de la ESFOT."}
                </p>

                <Link 
                    to="/login" 
                    className="p-3 mt-8 w-full text-center bg-blue-900 text-white font-semibold border rounded-xl hover:bg-blue-800 transition duration-300 shadow-sm"
                >
                    Iniciar Sesión
                </Link>
            </div>

        </div>
    )
}
