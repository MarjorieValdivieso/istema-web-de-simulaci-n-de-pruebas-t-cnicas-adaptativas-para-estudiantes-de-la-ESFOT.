import { Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { ToastContainer } from 'react-toastify'
import { FaKey } from 'react-icons/fa'
import { useFetch } from '../hooks/useFetch'

export const Forgot = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()

    const sendMail = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/recuperarpassword`
        await fetchDataBackend(url, dataForm, "POST")
    }

    return (
        <div className="flex flex-col sm:flex-row min-h-screen bg-slate-50">
            <ToastContainer />

            <div className="w-full sm:w-1/2 bg-white flex justify-center items-center p-6">
                <div className="w-full max-w-md">
                    <span className="inline-block bg-blue-100 text-blue-900 text-xs font-bold px-3 py-1 rounded-full uppercase mb-3">
                        Recuperación de Acceso
                    </span>
                    <h1 className="text-3xl font-black text-blue-950 mb-2">¿Olvidaste tu contraseña?</h1>
                    <p className="text-gray-500 text-sm mb-6">
                        Ingresa tu correo registrado y te enviaremos un enlace para restablecer tu clave.
                    </p>

                    <form onSubmit={handleSubmit(sendMail)} className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-gray-700">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="estudiante@epn.edu.ec"
                                className="block w-full rounded-xl border border-gray-300 py-2.5 px-3 text-gray-700 focus:border-blue-900 focus:outline-none"
                                {...register("email", { required: "El correo electrónico es obligatorio" })}
                            />
                            {errors.email && <p className="text-red-700 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        <button
                            disabled={loading}
                            className="bg-blue-900 text-white font-bold py-3 w-full rounded-xl hover:bg-blue-800 transition shadow-sm cursor-pointer disabled:opacity-60"
                        >
                            {loading ? "Enviando..." : "Enviar enlace de recuperación"}
                        </button>
                    </form>

                    <hr className="my-6 border-gray-200" />

                    <div className="text-sm flex justify-between items-center">
                        <span className="text-gray-600">¿Recordaste tu contraseña?</span>
                        <Link
                            to="/login"
                            className="py-2 px-5 bg-blue-50 text-blue-900 font-bold border border-blue-200 rounded-xl hover:bg-blue-100 transition"
                        >
                            Iniciar sesión
                        </Link>
                    </div>
                </div>
            </div>

            <div className="hidden sm:flex sm:w-1/2 bg-blue-950 text-white flex-col justify-center items-center p-12 text-center">
                <div className="bg-blue-900 p-6 rounded-2xl border border-blue-800 mb-6">
                    <FaKey size={56} className="text-blue-200" />
                </div>
                <h2 className="text-3xl font-black mb-3">ESFOT TEST</h2>
                <p className="text-blue-200 max-w-md text-sm leading-relaxed">
                    Sistema web de simulación de pruebas técnicas adaptativas de la Escuela de Formación de Tecnólogos - EPN.
                </p>
            </div>
        </div>
    )
}
