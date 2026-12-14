import Table from "../components/list/Table"

const List = () => {
    return (
        <div>
            <h1 className='font-black text-3xl text-blue-950'>Banco de Reactivos</h1>
            <hr className='my-4 border-t border-slate-200' />
            <p className='mb-6 text-gray-600 text-sm'>
                Consulta, edita o administra las preguntas registradas para las simulaciones adaptativas.
            </p>
            <Table />
        </div>
    )
}

export default List
