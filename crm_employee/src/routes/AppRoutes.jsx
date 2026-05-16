import { Routes, Route } from 'react-router-dom'
import Dashboard from '../pages/Dashboard'
import Customers from '../pages/Customers'
import Leads from '../pages/Leads'
import Deals from '../pages/Deals'
import Tasks from '../pages/Tasks'
import Interactions from '../pages/Interactions'
import Attendance from '../pages/Attendance'
import Payslips from '../pages/Payslips'
import LeaveRequest from '../pages/LeaveRequest'
import Profile from '../pages/Profile'
import Calendar from '../pages/Calendar'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/attendance" element={<Attendance />} />
      <Route path="/payslips" element={<Payslips />} />
      <Route path="/leave-request" element={<LeaveRequest />} />
      <Route path="/customers" element={<Customers />} />
      <Route path="/leads" element={<Leads />} />
      <Route path="/deals" element={<Deals />} />
      <Route path="/interactions" element={<Interactions />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/calendar" element={<Calendar />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  )
}

export default AppRoutes