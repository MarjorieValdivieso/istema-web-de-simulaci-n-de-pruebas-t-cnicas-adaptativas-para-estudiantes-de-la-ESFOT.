import { useState } from "react"
import { toast, ToastContainer } from "react-toastify"

export const Form = () => {
    const [formData, setFormData] = useState({
        codigo: "",
        area: "",
        dificultad: "Intermedio",
        enunciado: "",
        opcionA: "",
        opcionB: "",
        opcionC: "",
        opcionD: "",
        respuestaCorrecta: "A",
        explicacion: ""
    })

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.enunciado || !formData.area) {
            toast.error("Completa el área tecnológica y el enunciado del reactivo")
            return
        }
        toast.success("Reactivo técnico guardado correctamente")
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <ToastContainer />

            <fieldset className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs">
                <legend className="text-sm font-bold text-blue-950 bg-blue-50 border border-blue-200 px-4 py-1 rounded-full">
                    Clasificación del Reactivo
                </legend>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-700">Código del Reactivo</label>
                        <input
                            type="text"
                            name="codigo"
                            value={formData.codigo}
                            onChange={handleChange}
                            placeholder="Ej. ESFOT-WEB-01"
                            className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-700">Área Tecnológica</label>
                        <select
                            name="area"
                            value={formData.area}
                            onChange={handleChange}
                            className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                        >
                            <option value="">--- Seleccionar ---</option>
                            <option value="Desarrollo Web & Frontend">Desarrollo Web & Frontend</option>
                            <option value="Backend & APIs">Backend & APIs</option>
                            <option value="Bases de Datos">Bases de Datos</option>
                            <option value="Redes y Sistemas Operativos">Redes y Sistemas Operativos</option>
                            <option value="Lógica y Estructuras de Datos">Lógica y Estructuras de Datos</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-700">Nivel de Dificultad</label>
                        <select
                            name="dificultad"
                            value={formData.dificultad}
                            onChange={handleChange}
                            className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                        >
                            <option value="Básico">Básico</option>
                            <option value="Intermedio">Intermedio</option>
                            <option value="Avanzado">Avanzado</option>
                        </select>
                    </div>
                </div>
            </fieldset>

            <fieldset className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs space-y-4">
                <legend className="text-sm font-bold text-blue-950 bg-blue-50 border border-blue-200 px-4 py-1 rounded-full">
                    Enunciado y Alternativas
                </legend>

                <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">Pregunta o Caso Técnico</label>
                    <textarea
                        name="enunciado"
                        rows="3"
                        value={formData.enunciado}
                        onChange={handleChange}
                        placeholder="Describe el problema técnico o pregunta de evaluación..."
                        className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {["A", "B", "C", "D"].map((letra) => (
                        <div key={letra}>
                            <label className="mb-1 block text-xs font-bold text-blue-900">Opción {letra}</label>
                            <input
                                type="text"
                                name={`opcion${letra}`}
                                value={formData[`opcion${letra}`]}
                                onChange={handleChange}
                                placeholder={`Texto de la alternativa ${letra}`}
                                className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                            />
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-semibold text-gray-700">Respuesta Correcta</label>
                        <select
                            name="respuestaCorrecta"
                            value={formData.respuestaCorrecta}
                            onChange={handleChange}
                            className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                        >
                            <option value="A">Opción A</option>
                            <option value="B">Opción B</option>
                            <option value="C">Opción C</option>
                            <option value="D">Opción D</option>
                        </select>
                    </div>

                    <div className="md:col-span-2">
                        <label className="mb-1.5 block text-sm font-semibold text-gray-700">Retroalimentación / Justificación</label>
                        <input
                            type="text"
                            name="explicacion"
                            value={formData.explicacion}
                            onChange={handleChange}
                            placeholder="Explica brevemente por qué esa respuesta es correcta"
                            className="block w-full rounded-xl border border-gray-300 py-2 px-3 text-gray-700"
                        />
                    </div>
                </div>
            </fieldset>

            <button
                type="submit"
                className="bg-blue-900 w-full py-3 text-white uppercase font-bold rounded-xl hover:bg-blue-800 cursor-pointer transition shadow-sm"
            >
                Guardar Reactivo Técnico
            </button>
        </form>
    )
}
