import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import SidebarNav from '../components/layout/SidebarNav'

// --- COMPONENT: MobileHeader (New for responsiveness) ---
const MobileHeader = ({ setIsOpen }) => (
  <header className="mobile-header">
    <span className="mobile-header-title">Admin Panel</span>
    <button className="mobile-menu-button" onClick={() => setIsOpen(true)}>
      &#9776;
    </button>
  </header>
)

// --- COMPONENT: MainDashboardLayout ---
const MainDashboardLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div>
      <MobileHeader setIsOpen={setIsSidebarOpen} />
      <SidebarNav isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default MainDashboardLayout
