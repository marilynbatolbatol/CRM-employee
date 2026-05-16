import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  const navItems = [
    { path: '/dashboard', icon: 'fas fa-th-large', label: 'Dashboard' },
    { path: '/attendance', icon: 'fas fa-clock', label: 'My Attendance' },
    { path: '/payslips', icon: 'fas fa-money-bill-wave', label: 'My Payslips' },
    { path: '/leave-request', icon: 'fas fa-file-invoice', label: 'Leave Request' },
    { path: '/customers', icon: 'fas fa-users', label: 'Customers' },
    { path: '/leads', icon: 'fas fa-address-book', label: 'Leads' },
    { path: '/deals', icon: 'fas fa-handshake', label: 'Deals' },
    { path: '/interactions', icon: 'fas fa-phone-alt', label: 'Interactions' },
    { path: '/tasks', icon: 'fas fa-tasks', label: 'Tasks' },
    { path: '/calendar', icon: 'fas fa-calendar-alt', label: 'Calendar' },
    { path: '/profile', icon: 'fas fa-user-circle', label: 'Profile' },
  ]

  return (
    <div className="sidebar">
      <div className="logo-area">
        <div className="logo">LOGO</div>
      </div>
      <div className="user-badge">
        <div className="user-name">John Doe</div>
        <div className="user-role">Sales Representative</div>
      </div>
      <div className="nav-menu">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
          >
            <i className={item.icon}></i>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default Sidebar