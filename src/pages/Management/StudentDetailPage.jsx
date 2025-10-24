import React from 'react'
import { useParams } from 'react-router-dom'
import { dashboardStyles } from '../DashboardHome.jsx' // Import shared styles

const StudentDetailPage = () => {
  const { studentId } = useParams()

  return (
    <div>
      <h1>Student Detail Page</h1>
      <p>A 360-degree view of a single student.</p>
      <div style={dashboardStyles.card} className="card">
        <h2>Profile Information for Student: {studentId}</h2>
        <p>
          <strong>Name:</strong> [Student Name]
        </p>
        <p>
          <strong>Email:</strong> [student.email@college.edu]
        </p>
        <p>
          <strong>Status:</strong>{' '}
          <span style={{ color: 'green' }}>Active</span>
        </p>
      </div>
      <div style={dashboardStyles.card} className="card">
        <h2>Tabs</h2>
        <p>
          Booking History, Penalty Log, and Reports would be displayed here in
          tabs.
        </p>
      </div>
    </div>
  )
}

export default StudentDetailPage
