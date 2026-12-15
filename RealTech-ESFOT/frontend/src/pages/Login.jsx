import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link, useNavigate } from "react-router"
import { useForm } from "react-hook-form"
import { ToastContainer } from "react-toastify"
import { useFetch } from "../hooks/useFetch"
import storeAuth from "../context/storeAuth"
import storeProfile from "../context/storeProfile"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()
    const { register, handleSubmit, formState: { errors } } = useForm()
    const { fetchDataBackend, loading } = useFetch()
    const { setToken, setRoll } = storeAuth()

    const loginUser = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/veterinario/login`
        const response = await fetchDataBackend(url, dataForm, "POST")

        if (response?.token) {
            setToken(response.token)
            setRoll(response.rol || "estudiante")
            await storeProfile.getState().profile()
            navigate("/dashboard")
        }
    }

    return (
        <div className="flex flex-col sm:flex-row min-h-screen bg-slate-50">
            <ToastContainer />

            <div className="hidden sm:flex sm:w-1/2 bg-blue-950 text-white flex-col justify-center items-center p-12 text-center">
                <span className="bg-blue-900 border border-blue-800 px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase text-blue-200 mb-4">
                    EPN • ESFOT
                </span>
                <h2 className="text-4xl font-black mb-3">ESFOT TEST</h2>
                <p className="text-blue-200 max-w-md text-sm leading-relaxed">
                    Plataforma de simulación de pruebas técnicas adaptativas. Inicia sesión con tu cuenta registrada para acceder al panel.
                </p>
            </div>

            <div className="w-full sm:w-1/2 flex justify-center items-center bg-white p-6">
                <div className="w-full max-w-md">
                    <h1 className="text-3xl font-black text-blue-950 mb-2">Iniciar Sesión</h1>
                    <p className="text-gray-500 text-sm mb-6">Ingresa tus credenciales para continuar</p>

                    <form onSubmit={handleSubmit(loginUser)} className="space-y-4">
                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-gray-700">Correo electrónico</label>
                            <input
                                type="email"
                                placeholder="correo@epn.edu.ec"
                                className="block w-full rounded-xl border border-gray-300 py-2.5 px-3 text-gray-700 focus:border-blue-900 focus:outline-none"
                                {...register("email", { required: "El correo electrónico es obligatorio" })}
                            />
                            {errors.email && <p className="text-red-700 text-xs mt-1">{errors.email.message}</p>}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-semibold text-gray-700">Contraseña</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Ingresa tu contraseña"
                                    className="block w-full rounded-xl border border-gray-300 py-2.5 px-3 pr-10 text-gray-700 focus:border-blue-900 focus:outline-none"
                                    {...register("password", { required: "La contraseña es obligatoria" })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-3 text-gray-500 hover:text-blue-900 cursor-pointer"
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                            {errors.password && <p className="text-red-700 text-xs mt-1">{errors.password.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-blue-900 text-white font-bold py-3 w-full rounded-xl hover:bg-blue-800 transition cursor-pointer disabled:opacity-60"
                        >
                            {loading ? "Ingresando..." : "Ingresar"}
                        </button>
                    </form>

                    <div className="mt-6 flex justify-between items-center text-sm">
                        <Link to="/forgot" className="text-blue-900 font-semibold hover:underline">
                            ¿Olvidaste tu contraseña?
                        </Link>
                        <Link to="/register" className="text-blue-900 font-bold hover:underline">
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login
