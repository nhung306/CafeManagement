import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import Order from '../pages/Order'
import MainLayout from '../layouts/MainLayout'

function isAuthed() {
  return !!localStorage.getItem('user')
}

function PrivateRoute({ children }: { children: JSX.Element }) {
  return isAuthed() ? children : <Navigate to="/" replace />
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/order" element={<PrivateRoute><Order /></PrivateRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}