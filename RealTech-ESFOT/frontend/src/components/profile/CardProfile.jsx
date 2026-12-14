import { FaUserGraduate } from "react-icons/fa"
import storeProfile from "../../context/storeProfile"

export const CardProfile = () => {
    const { user } = storeProfile()

    return (
        <div className="bg-white border border-slate-200 p-6 flex flex-col items-center shadow-xs rounded-2xl space-y-3">
            <div className="w-24 h-24 rounded-full bg-blue-50 border-2 border-blue-900 flex items-center justify-center text-blue-900">
                <FaUserGraduate size={44} />
            </div>

            <h3 className="font-bold text-lg text-blue-950">
                {user?.nombre} {user?.apellido}
            </h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-900 uppercase">
                {user?.rol || "Estudiante ESFOT"}
            </span>

            <div className="w-full pt-4 border-t border-slate-100 space-y-2 text-sm text-gray-700">
                <p><b>Nombre:</b> {user?.nombre || "---"}</p>
                <p><b>Apellido:</b> {user?.apellido || "---"}</p>
                <p><b>Dirección:</b> {user?.direccion || "---"}</p>
                <p><b>Teléfono:</b> {user?.celular || user?.telefono || "---"}</p>
                <p><b>Correo:</b> {user?.email || "---"}</p>
            </div>
        </div>
    )
}
