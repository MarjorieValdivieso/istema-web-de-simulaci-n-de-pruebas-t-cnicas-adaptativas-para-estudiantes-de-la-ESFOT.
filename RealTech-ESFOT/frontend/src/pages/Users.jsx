import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import storeAuth from "../context/storeAuth"
import storeProfile from "../context/storeProfile"
import { useFetch } from "../hooks/useFetch"

const Users = () => {
    const { token } = storeAuth()
    const { user } = storeProfile()
    const { fetchDataBackend, loading } = useFetch()
    const { register, handleSubmit, reset } = useForm({
        defaultValues: { rol: "estudiante" }
    })

    const [usuarios, setUsuarios] = useState([])
    const puedeGestionar = ["docente", "admin"].includes(user?.rol)

    const cargarUsuarios = useCallback(async () => {
        if (!token) return
        try {
            const url = `${import.meta.env.VITE_BACKEND_URL}/usuarios`
            const { data } = await axios.get(url, {
                headers: { Authorization: `Bearer ${token}` }
            })
            setUsuarios(Array.isArray(data) ? data : [])
        } catch (error) {
            toast.error(error.response?.data?.msg || "No se pudo cargar la lista de usuarios")
        }
    }, [token])

    useEffect(() => {
        cargarUsuarios()
    }, [cargarUsuarios])

    const crearUsuario = async (dataForm) => {
        const payload = {
            ...dataForm,
            semestre: dataForm.semestre === "" ? null : Number(dataForm.semestre)
        }
        const url = `${import.meta.env.VITE_BACKEND_URL}/usuarios`
        const res = await fetchDataBackend(url, payload, "POST", {
            Authorization: `Bearer ${token}`
        })
        if (res) {
            reset({ rol: "estudiante" })
            await cargarUsuarios()
        }
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="font-black text-3xl text-blue-950">Gestión de Usuarios</h1>
                <p className="text-sm text-gray-600 mt-1">
                    Sprint 2: consulta y registro de cuentas para la plataforma RealTech-ESFOT.
                </p>
            </div>

            {puedeGestionar && (
                <form
                    onSubmit={handleSubmit(crearUsuario)}
                    className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-4"
                >
                    <input
                        type="text"
                        placeholder="Nombre"
                        className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                        {...register("nombre", { required: true })}
                    />
                    <input
                        type="text"
                        placeholder="Apellido"
                        className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                        {...register("apellido", { required: true })}
                    />
                    <input
                        type="email"
                        placeholder="correo@epn.edu.ec"
                        className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                        {...register("email", { required: true })}
                    />
                    <input
                        type="password"
                        placeholder="Contraseña (mín. 6)"
                        className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                        {...register("password", { required: true, minLength: 6 })}
                    />
                    <select
                        className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                        {...register("rol")}
                    >
                        <option value="estudiante">Estudiante</option>
                        <option value="docente">Docente</option>
                        <option value="admin">Administrador</option>
                    </select>
                    <div className="grid grid-cols-2 gap-2">
                        <input
                            type="text"
                            placeholder="Carrera"
                            className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                            {...register("carrera")}
                        />
                        <input
                            type="number"
                            min={1}
                            max={6}
                            placeholder="Semestre"
                            className="rounded-xl border border-gray-300 px-3 py-2 text-sm"
                            {...register("semestre")}
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="md:col-span-3 bg-blue-900 text-white font-bold py-2.5 rounded-xl hover:bg-blue-800 cursor-pointer transition disabled:opacity-60"
                    >
                        {loading ? "Registrando..." : "Registrar usuario"}
                    </button>
                </form>
            )}

            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
                <table className="w-full text-sm">
                    <thead className="bg-blue-950 text-blue-100 text-xs uppercase">
                        <tr>
                            <th className="p-3 text-left">Nombre</th>
                            <th className="p-3 text-left">Correo</th>
                            <th className="p-3 text-left">Rol</th>
                            <th className="p-3 text-left">Carrera</th>
                            <th className="p-3 text-left">Semestre</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                        {usuarios.map((u) => (
                            <tr key={u._id} className="hover:bg-slate-50">
                                <td className="p-3 font-semibold text-blue-950">{u.nombre} {u.apellido}</td>
                                <td className="p-3">{u.email}</td>
                                <td className="p-3 capitalize">{u.rol}</td>
                                <td className="p-3">{u.carrera || "---"}</td>
                                <td className="p-3">{u.semestre ?? "---"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Users
