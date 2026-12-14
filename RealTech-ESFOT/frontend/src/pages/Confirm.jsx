import { useEffect, useCallback } from 'react'
import { Link, useParams } from 'react-router'
import { ToastContainer } from 'react-toastify'
import { FaCheckCircle } from 'react-icons/fa'
import { useFetch } from '../hooks/useFetch'

export const Confirm = () => {
    const { fetchDataBackend } = useFetch()
    const { token } = useParams()

    const verifyToken = useCallback(async () => {
        if (!token) return
        const url = `${import.meta.env.VITE_BACKEND_URL}/confirmar/${token}`
        await fetchDataBackend(url)
    }, [token, fetchDataBackend])

    useEffect(() => {
        verifyToken()
    }, [verifyToken])

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
            <ToastContainer />
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-md border border-slate-200 max-w-md w-full text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 text-blue-900 flex items-center justify-center mb-6">
                    <FaCheckCircle size={44} />
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-blue-950">Cuenta Verificada</h1>
                <p className="text-gray-600 mt-3 text-sm md:text-base">
                    Tu correo institucional ha sido confirmado correctamente. Ya puedes ingresar al simulador de pruebas técnicas de la ESFOT.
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
