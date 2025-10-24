import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainDashboardLayout from './layouts/MainDashboardLayout'
import DashboardHome from './pages/DashboardHome'
import TripManagementHome from './pages/Management/TripManagementHome'
import StudentDetailPage from './pages/Management/StudentDetailPage'
import LiveTracking from './pages/LiveTracking'

// --- COMPONENT: SplashScreen ---
const splashScreenStyles = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '100vh',
  backgroundColor: '#ffffff',
}
const splashImageStyles = {
  maxWidth: '150px',
}
const SplashScreen = () => (
  <div style={splashScreenStyles}>
    <img src="/collegeLogo.png" alt="College Logo" style={splashImageStyles} />
  </div>
)

// --- MAIN App Component ---
function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <SplashScreen />
  }

  return (
    <Routes>
      <Route path="/" element={<MainDashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="trips" element={<TripManagementHome />} />
        <Route path="students/:studentId" element={<StudentDetailPage />} />
        <Route path="tracking" element={<LiveTracking />} />
      </Route>
    </Routes>
  )
}

export default App
