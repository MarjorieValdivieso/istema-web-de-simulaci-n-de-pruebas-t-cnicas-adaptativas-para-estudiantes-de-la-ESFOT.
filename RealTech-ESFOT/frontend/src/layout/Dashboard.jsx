import { Link, Outlet, useLocation } from 'react-router'
import { FaChartPie, FaUserCog, FaClipboardList, FaPlusCircle, FaComments, FaSignOutAlt, FaGraduationCap } from 'react-icons/fa'
import storeAuth from '../context/storeAuth'
import storeProfile from '../context/storeProfile'

const Dashboard = () => {
    const location = useLocation()
    const urlActual = location.pathname
    const { clearToken, roll } = storeAuth()
    const { user, clearUser } = storeProfile()

    const handleLogout = () => {
        clearToken()
        clearUser()
    }

    const navItems = [
        { to: '/dashboard', label: 'Panel General', icon: <FaChartPie /> },
        { to: '/dashboard/profile', label: 'Mi Perfil', icon: <FaUserCog /> },
        { to: '/dashboard/list', label: 'Banco de Reactivos', icon: <FaClipboardList /> },
        { to: '/dashboard/create', label: 'Nuevo Reactivo', icon: <FaPlusCircle /> },
        { to: '/dashboard/chat', label: 'Sala de Soporte', icon: <FaComments /> },
    ]

    return (
        <div className='md:flex md:min-h-screen bg-slate-50'>
            {/* Menú lateral */}
            <aside className='md:w-64 bg-blue-950 text-white px-5 py-6 flex flex-col justify-between shadow-xl'>
                <div>
                    <div className='text-center'>
                        <span className='inline-block bg-blue-900 border border-blue-800 px-3 py-1 rounded-xl text-xs font-bold tracking-widest uppercase text-blue-200 mb-2'>
                            EPN • ESFOT
                        </span>
                        <h2 className='text-2xl font-black tracking-wide text-white'>ESFOT TEST</h2>
                    </div>

                    <div className='mt-6 flex flex-col items-center'>
                        <div className='w-20 h-20 rounded-full bg-blue-900 border-2 border-blue-400 flex items-center justify-center text-blue-100 shadow-inner'>
                            <FaGraduationCap size={36} />
                        </div>
                        <p className='text-slate-200 text-center mt-3 text-sm font-semibold flex items-center gap-2'>
                            <span className='bg-emerald-500 w-2.5 h-2.5 inline-block rounded-full'></span>
                            {user?.nombre ? `${user.nombre} ${user.apellido || ''}` : 'Usuario ESFOT'}
                        </p>
                        <p className='text-blue-300 text-center mt-1 text-xs uppercase tracking-wider'>
                            Rol: {user?.rol || roll || 'Estudiante'}
                        </p>
                    </div>

                    <hr className='my-6 border-blue-800' />

                    <ul className='space-y-2'>
                        {navItems.map((item) => {
                            const active = urlActual === item.to
                            return (
                                <li key={item.to}>
                                    <Link
                                        to={item.to}
                                        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                                            active
                                                ? 'bg-blue-800 text-white shadow-sm'
                                                : 'text-blue-200 hover:bg-blue-900/60 hover:text-white'
                                        }`}
                                    >
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </div>

                <div className='pt-6 border-t border-blue-900 text-center text-xs text-blue-300'>
                    Simulación Técnica Adaptativa
                </div>
            </aside>

            {/* Área principal */}
            <div className='flex-1 flex flex-col justify-between min-h-screen'>
                {/* Barra superior */}
                <header className='bg-white border-b border-slate-200 px-6 py-3 flex justify-between md:justify-end items-center gap-4 shadow-xs'>
                    <div className='text-sm font-semibold text-blue-950'>
                        {user?.email || 'Sesión activa'}
                    </div>
                    <Link
                        to='/'
                        onClick={handleLogout}
                        className='inline-flex items-center gap-2 text-white text-sm font-semibold bg-red-700 hover:bg-red-800 px-4 py-2 rounded-xl transition'
                    >
                        <FaSignOutAlt />
                        <span>Salir</span>
                    </Link>
                </header>

                {/* Contenido dinámico */}
                <main className='flex-1 overflow-y-auto p-6 md:p-8'>
                    <Outlet />
                </main>

                {/* Footer */}
                <footer className='bg-blue-950 text-blue-200 text-xs py-3 px-6 text-center'>
                    © 2026 Escuela de Formación de Tecnólogos (ESFOT) - EPN. Todos los derechos reservados.
                </footer>
            </div>
        </div>
    )
}

export default Dashboard
