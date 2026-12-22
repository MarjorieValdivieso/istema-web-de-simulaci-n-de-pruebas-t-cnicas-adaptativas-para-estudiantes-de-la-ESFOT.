import { useState } from "react"
import { toast } from "react-toastify"
import storeAuth from "../../context/storeAuth"
import storeProfile from "../../context/storeProfile"
import { useFetch } from "../../hooks/useFetch"

const CardPassword = () => {
    const { token } = storeAuth()
    const { user } = storeProfile()
    const { fetchDataBackend, loading } = useFetch()

    const [passwords, setPasswords] = useState({
        passwordActual: "",
        passwordNuevo: ""
    })

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!user?._id) {
            toast.error("No se pudo identificar el usuario actual")
            return
        }

        if (!passwords.passwordActual || !passwords.passwordNuevo) {
            toast.error("Completa la contraseña actual y la nueva contraseña")
            return
        }

        if (passwords.passwordNuevo.length < 6) {
            toast.error("La nueva contraseña debe tener al menos 6 caracteres")
            return
        }

        const url = `${import.meta.env.VITE_BACKEND_URL}/usuario/actualizarpassword/${user._id}`
        const response = await fetchDataBackend(url, {
            passwordactual: passwords.passwordActual,
            passwordnuevo: passwords.passwordNuevo
        }, "PUT", {
            Authorization: `Bearer ${token}`
        })

        if (response) {
            setPasswords({ passwordActual: "", passwordNuevo: "" })
        }
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs mt-6">
            <h2 className="font-black text-xl mb-4 text-blue-950">Cambiar contraseña</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Contraseña actual</label>
                    <input
                        type="password"
                        value={passwords.passwordActual}
                        onChange={(e) => setPasswords({ ...passwords, passwordActual: e.target.value })}
                        placeholder="Ingresa tu contraseña actual"
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Nueva contraseña</label>
                    <input
                        type="password"
                        value={passwords.passwordNuevo}
                        onChange={(e) => setPasswords({ ...passwords, passwordNuevo: e.target.value })}
                        placeholder="Ingresa la nueva contraseña"
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-900 px-6 py-2.5 text-white font-bold rounded-xl hover:bg-blue-800 cursor-pointer transition disabled:opacity-60"
                >
                    {loading ? "Actualizando..." : "Actualizar contraseña"}
                </button>
            </form>
        </div>
    )
}

export default CardPassword
