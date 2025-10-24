import React from 'react'
import { dashboardStyles } from './DashboardHome.jsx' // Import shared styles

const LiveTracking = () => {
  return (
    <div>
      <h1>Live Bus Tracking</h1>
      <p>A real-time map view of all active buses.</p>
      <div
        style={{
          ...dashboardStyles.card,
          height: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#e0e0e0',
        }}
        className="card"
      >
        <p>
          A large map component (e.g., Google Maps, Mapbox) would be rendered
          here.
        </p>
      </div>
    </div>
  )
}

export default LiveTracking
