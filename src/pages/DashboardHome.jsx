import React from 'react'

// To keep the file structure clean, we define and export shared styles
// from this main dashboard page. Other pages will import from here.
export const dashboardStyles = {
  pageHeader: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#23272D',
    marginBottom: '30px',
  },
  card: {
    background: '#ffffff',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.07)',
    marginBottom: '25px',
  },
  cardTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#343a40',
    margin: '0 0 20px 0',
  },
  metricText: {
    fontSize: '1rem',
    color: '#5a6268',
    margin: '8px 0',
  },
  button: {
    backgroundColor: '#00A884',
    color: 'white',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.9rem',
    transition: 'background-color 0.2s',
  },
}

const DashboardHome = () => {
  return (
    <div>
      <h1 style={dashboardStyles.pageHeader}>Dashboard</h1>

      <div style={dashboardStyles.card} className="card">
        <h2 style={dashboardStyles.cardTitle}>Key Metrics</h2>
        <p style={dashboardStyles.metricText}>Today's Bookings: 150</p>
        <p style={dashboardStyles.metricText}>Active Waitlists: 3</p>
        <p style={dashboardStyles.metricText}>No-Shows Today: 5</p>
      </div>

      <div style={dashboardStyles.card} className="card">
        <h2 style={dashboardStyles.cardTitle}>Alerts Panel</h2>
        <p style={dashboardStyles.metricText}>
          <strong>High Priority:</strong> Waitlist for 5:30 PM trip is at 42.
          &nbsp;
          <button style={dashboardStyles.button} className="alert-button">
            Approve Additional Bus
          </button>
        </p>
      </div>
    </div>
  )
}

export default DashboardHome
