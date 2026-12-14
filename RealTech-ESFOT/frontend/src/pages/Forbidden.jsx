import { Link } from 'react-router'
import { FaLock } from 'react-icons/fa'

export const Forbidden = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-md border border-slate-200 max-w-md w-full text-center">
                <div className="w-20 h-20 mx-auto rounded-full bg-red-50 text-red-700 flex items-center justify-center mb-6">
                    <FaLock size={38} />
                </div>
                <h1 className="text-2xl md:text-3xl font-black text-blue-950">Acceso Restringido</h1>
                <p className="text-gray-600 mt-3 text-sm md:text-base">
                    No cuentas con los permisos necesarios para acceder a este módulo del sistema.
                </p>
                <Link
                    to="/dashboard"
                    className="mt-8 block w-full py-3 px-6 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition"
                >
                    Volver al Panel
                </Link>
            </div>
        </div>
    )
}
