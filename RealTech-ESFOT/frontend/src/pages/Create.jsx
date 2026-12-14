import { Form } from '../components/create/Form'

const Create = () => {
    return (
        <div>
            <h1 className='font-black text-3xl text-blue-950'>Registrar Reactivo Técnico</h1>
            <hr className='my-4 border-t border-slate-200' />
            <p className='mb-6 text-gray-600 text-sm'>
                Agrega nuevas preguntas al banco adaptativo de la ESFOT definiendo su área, dificultad y alternativas.
            </p>
            <Form />
        </div>
    )
}

export default Create
