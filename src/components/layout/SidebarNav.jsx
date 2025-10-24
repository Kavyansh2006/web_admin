import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Dashboard' },
  { to: '/trips', label: 'Trip Management' },
  { to: '/students/S001', label: 'Student Details' },
  { to: '/tracking', label: 'Live Tracking' },
]

const linkStyleDetails = {
  height: 52,
  padding: 16,
  margin: 8,
}

// Styles for SidebarNav
const sidebarStyles = {
  header: {
    padding: '24px 20px',
    fontSize: '1.6rem',
    fontWeight: '700',
    textAlign: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  navList: {
    listStyleType: 'none',
    padding: '10px 15px',
    margin: 0,
    position: 'relative',
  },
  slider: {
    position: 'absolute',
    left: '15px',
    width: 'calc(100% - 30px)',
    height: `${linkStyleDetails.height}px`,
    backgroundColor: '#00A884',
    borderRadius: '8px',
    transition: 'top 0.25s cubic-bezier(0.65, 0, 0.35, 1)',
    zIndex: 1,
  },
  navLinkBase: {
    position: 'relative',
    zIndex: 2,
    display: 'flex',
    alignItems: 'center',
    color: '#A6ADB4',
    textDecoration: 'none',
    fontWeight: '600',
    borderRadius: '8px',
    padding: `${linkStyleDetails.padding}px 20px`,
    height: `${linkStyleDetails.height}px`,
    marginBottom: `${linkStyleDetails.margin}px`,
    transition: 'color 0.3s',
  },
  navLinkActive: {
    color: '#ffffff',
  },
}

const SidebarNav = ({ isOpen, setIsOpen }) => {
  const location = useLocation()
  const activeIndex = navLinks.findIndex(
    link =>
      location.pathname.startsWith(link.to) &&
      (link.to !== '/' || location.pathname === '/'),
  )
  const sliderTopPosition =
    activeIndex !== -1
      ? activeIndex * (linkStyleDetails.height + linkStyleDetails.margin)
      : -100

  // Close sidebar on link click (for mobile)
  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      setIsOpen(false)
    }
  }

  return (
    <nav className={`sidebar ${isOpen ? 'is-open' : ''}`}>
      <button className="sidebar-close-button" onClick={() => setIsOpen(false)}>
        &times;
      </button>
      <div style={sidebarStyles.header}>Admin Panel</div>
      <ul style={sidebarStyles.navList}>
        <div
          style={{
            ...sidebarStyles.slider,
            top: `${10 + sliderTopPosition}px`,
          }}
        />
        {navLinks.map(link => (
          <li key={link.label}>
            <NavLink
              to={link.to}
              style={({ isActive }) => ({
                ...sidebarStyles.navLinkBase,
                ...(isActive ? sidebarStyles.navLinkActive : null),
              })}
              onClick={handleLinkClick} // Close on click
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default SidebarNav
