import { useState } from "react"
import { toast } from "react-toastify"

const CardPassword = () => {
    const [passwords, setPasswords] = useState({ actual: "", nueva: "" })

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!passwords.actual || !passwords.nueva) {
            toast.error("Completa ambos campos de contraseña")
            return
        }
        toast.success("Contraseña actualizada correctamente")
        setPasswords({ actual: "", nueva: "" })
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs mt-6">
            <h2 className='font-black text-xl mb-4 text-blue-950'>Cambiar contraseña</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Contraseña actual</label>
                    <input
                        type="password"
                        value={passwords.actual}
                        onChange={(e) => setPasswords({ ...passwords, actual: e.target.value })}
                        placeholder="Ingresa tu contraseña actual"
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-semibold text-gray-700">Nueva contraseña</label>
                    <input
                        type="password"
                        value={passwords.nueva}
                        onChange={(e) => setPasswords({ ...passwords, nueva: e.target.value })}
                        placeholder="Ingresa la nueva contraseña"
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>
                <button
                    type="submit"
                    className='bg-blue-900 px-6 py-2.5 text-white font-bold rounded-xl hover:bg-blue-800 cursor-pointer transition'
                >
                    Actualizar contraseña
                </button>
            </form>
        </div>
    )
}

export default CardPassword
