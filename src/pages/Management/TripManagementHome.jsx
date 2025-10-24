import React from 'react'
import { dashboardStyles } from '../DashboardHome.jsx' // Import shared styles

const TripManagementHome = () => {
  return (
    <div>
      <h1>Trip Management</h1>
      <p>Create, view, and manage all bus trips.</p>
      <button style={dashboardStyles.button}>+ Create New Trip</button>
      <div style={dashboardStyles.card} className="card">
        <h2>Scheduled Trips</h2>
        <p>
          A filterable table of all scheduled trips would be displayed here.
        </p>
      </div>
    </div>
  )
}

export default TripManagementHome
