import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ComponentsPage } from './pages/ComponentsPage'
import { RegisterPage } from './pages/RegisterPage'

function RedirectToRegister() {
  const location = useLocation()
  return <Navigate to={{ pathname: '/register', search: location.search }} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/components" element={<ComponentsPage />} />
        <Route path="*" element={<RedirectToRegister />} />
      </Routes>
    </BrowserRouter>
  )
}
