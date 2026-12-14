import { useState } from "react"
import { Link } from "react-router"
import { MdDeleteForever, MdInfo, MdPublishedWithChanges } from "react-icons/md"

const Table = () => {
    const [reactivos, setReactivos] = useState([
        {
            _id: "1",
            codigo: "ESFOT-WEB-01",
            enunciado: "¿Cuál es el propósito principal de useEffect en React?",
            area: "Desarrollo Web & Frontend",
            dificultad: "Intermedio",
            estado: "Activo"
        },
        {
            _id: "2",
            codigo: "ESFOT-BD-04",
            enunciado: "¿Qué cláusula SQL permite agrupar filas que tienen los mismos valores?",
            area: "Bases de Datos",
            dificultad: "Básico",
            estado: "Activo"
        }
    ])

    const handleDelete = (id) => {
        setReactivos(reactivos.filter((item) => item._id !== id))
    }

    return (
        <div className="bg-white rounded-2xl shadow-xs border border-slate-200 overflow-x-auto">
            <table className="w-full table-auto text-sm">
                <thead className="bg-blue-950 text-blue-100 text-xs uppercase">
                    <tr>
                        {["N°", "Código", "Enunciado", "Área", "Dificultad", "Estado", "Acciones"].map((header) => (
                            <th key={header} className="p-3.5 text-left">{header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-gray-700">
                    {reactivos.map((item, index) => (
                        <tr key={item._id} className="hover:bg-slate-50 transition">
                            <td className="p-3.5 font-bold text-blue-950">{index + 1}</td>
                            <td className="p-3.5 font-mono text-xs">{item.codigo}</td>
                            <td className="p-3.5 max-w-xs truncate">{item.enunciado}</td>
                            <td className="p-3.5">{item.area}</td>
                            <td className="p-3.5">
                                <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-900">
                                    {item.dificultad}
                                </span>
                            </td>
                            <td className="p-3.5">
                                <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700">
                                    {item.estado}
                                </span>
                            </td>
                            <td className="p-3.5 flex items-center gap-2">
                                <Link to={`/dashboard/details/${item._id}`} title="Ver detalle">
                                    <MdInfo className="h-6 w-6 text-blue-900 hover:text-blue-600" />
                                </Link>
                                <Link to={`/dashboard/update/${item._id}`} title="Actualizar">
                                    <MdPublishedWithChanges className="h-6 w-6 text-amber-600 hover:text-amber-500" />
                                </Link>
                                <button onClick={() => handleDelete(item._id)} title="Eliminar" className="cursor-pointer">
                                    <MdDeleteForever className="h-6 w-6 text-red-700 hover:text-red-500" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default Table
