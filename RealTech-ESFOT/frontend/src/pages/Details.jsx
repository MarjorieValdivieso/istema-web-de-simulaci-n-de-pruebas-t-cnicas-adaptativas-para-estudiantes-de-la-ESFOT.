import { useParams, Link } from "react-router"
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa"

const Details = () => {
    const { id } = useParams()

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className='font-black text-3xl text-blue-950'>Detalle del Reactivo #{id}</h1>
                    <p className='text-gray-600 text-sm mt-1'>Ficha técnica y parámetros adaptativos de evaluación.</p>
                </div>
                <Link
                    to="/dashboard/list"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-blue-950 font-semibold rounded-xl hover:bg-slate-100 transition text-sm"
                >
                    <FaArrowLeft />
                    <span>Volver al listado</span>
                </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900">
                        Área: Desarrollo Web & Frontend
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                        Dificultad: Intermedio
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        <FaCheckCircle /> Activo
                    </span>
                </div>

                <div>
                    <h2 className="text-sm font-bold text-gray-500 uppercase">Enunciado</h2>
                    <p className="text-lg font-semibold text-blue-950 mt-1">
                        ¿Cuál es el propósito principal de useEffect en React?
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl border border-emerald-400 bg-emerald-50 text-sm font-semibold text-emerald-950">
                        A) Ejecutar efectos secundarios sincronizados con el ciclo de vida del componente (Correcta)
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-gray-700">
                        B) Crear contextos globales sin necesidad de proveedores
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-gray-700">
                        C) Compilar estilos de Tailwind CSS en tiempo de ejecución
                    </div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-gray-700">
                        D) Reemplazar el enrutamiento de React Router
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Details
