import { BrowserRouter, Route, Routes } from 'react-router'
import { useEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import { Home } from './pages/Home'
import Login from './pages/Login'
import { Register } from './pages/Register'
import { Forgot } from './pages/Forgot'
import { Confirm } from './pages/Confirm'
import { NotFound } from './pages/NotFound'
import { Forbidden } from './pages/Forbidden'
import Dashboard from './layout/Dashboard'
import Profile from './pages/Profile'
import Users from './pages/Users'
import List from './pages/List'
import Details from './pages/Details'
import Create from './pages/Create'
import Update from './pages/Update'
import Chat from './pages/Chat'
import Reset from './pages/Reset'
import Panel from './pages/Panel'
import PublicRoute from './routes/PublicRoute'
import ProtectedRoute from './routes/ProtectedRoute'
import storeProfile from './context/storeProfile'
import storeAuth from './context/storeAuth'

function App() {
  const { token } = storeAuth()

  useEffect(() => {
    if (token) {
      storeProfile.getState().profile()
    }
  }, [token])

  return (
    <BrowserRouter>
      <ToastContainer />
      <Routes>
        <Route element={<PublicRoute />}>
          <Route index element={<Home />} />
          <Route path='login' element={<Login />} />
          <Route path='register' element={<Register />} />
          <Route path='forgot' element={<Forgot />} />
          <Route path='forgot/:id' element={<Forgot />} />
          <Route path='confirm/:token' element={<Confirm />} />
          <Route path='confirmar/:token' element={<Confirm />} />
          <Route path='reset/:token' element={<Reset />} />
          <Route path='forbidden' element={<Forbidden />} />
          <Route path='*' element={<NotFound />} />
        </Route>

        <Route element={<ProtectedRoute />}>
          <Route path='/dashboard' element={<Dashboard />}>
            <Route index element={<Panel />} />
            <Route path='profile' element={<Profile />} />
            <Route path='users' element={<Users />} />
            <Route path='list' element={<List />} />
            <Route path='details/:id' element={<Details />} />
            <Route path='create' element={<Create />} />
            <Route path='update/:id' element={<Update />} />
            <Route path='chat' element={<Chat />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
