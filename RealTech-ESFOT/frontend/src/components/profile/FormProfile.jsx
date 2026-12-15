import { useState, useEffect } from "react"
import { toast } from "react-toastify"
import storeProfile from "../../context/storeProfile"
import storeAuth from "../../context/storeAuth"
import { useFetch } from "../../hooks/useFetch"

const FormularioPerfil = () => {
    const { user, profile } = storeProfile()
    const { token } = storeAuth()
    const { fetchDataBackend, loading } = useFetch()

    const [form, setForm] = useState({
        nombre: "",
        apellido: "",
        direccion: "",
        celular: "",
        email: ""
    })

    useEffect(() => {
        if (user) {
            setForm({
                nombre: user.nombre || "",
                apellido: user.apellido || "",
                direccion: user.direccion || "",
                celular: user.celular || user.telefono || "",
                email: user.email || ""
            })
        }
    }, [user])

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (!form.nombre.trim() || !form.apellido.trim() || !form.email.trim()) {
            toast.error("Nombre, apellido y correo son obligatorios")
            return
        }

        const url = `${import.meta.env.VITE_BACKEND_URL}/perfil`
        const response = await fetchDataBackend(url, form, "PUT", {
            Authorization: `Bearer ${token}`
        })

        if (response) {
            await profile()
        }
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className='font-black text-xl mb-4 text-blue-950'>Actualizar datos personales</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Nombre</label>
                    <input
                        type="text"
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Apellido</label>
                    <input
                        type="text"
                        name="apellido"
                        value={form.apellido}
                        onChange={handleChange}
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Dirección</label>
                    <input
                        type="text"
                        name="direccion"
                        value={form.direccion}
                        onChange={handleChange}
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Teléfono / Celular</label>
                    <input
                        type="text"
                        name="celular"
                        value={form.celular}
                        onChange={handleChange}
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Correo electrónico</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className='bg-blue-900 px-6 py-2.5 text-white font-bold rounded-xl hover:bg-blue-800 cursor-pointer transition disabled:opacity-60'
                >
                    {loading ? "Guardando..." : "Guardar cambios"}
                </button>
            </form>
        </div>
    )
}

export default FormularioPerfil
