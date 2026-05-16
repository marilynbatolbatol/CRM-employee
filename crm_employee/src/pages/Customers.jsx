import { useState } from 'react'
import SummaryCards from '../components/SummaryCards'

const Customers = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedYear, setSelectedYear] = useState('')
  const [appliedFilters, setAppliedFilters] = useState({
    month: '',
    year: ''
  })
  const [showModal, setShowModal] = useState(false)
  const [viewCustomer, setViewCustomer] = useState(null)
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    address: '',
    status: 'Active'
  })
  
  const months = [
    { value: '01', label: 'January' },
    { value: '02', label: 'February' },
    { value: '03', label: 'March' },
    { value: '04', label: 'April' },
    { value: '05', label: 'May' },
    { value: '06', label: 'June' },
    { value: '07', label: 'July' },
    { value: '08', label: 'August' },
    { value: '09', label: 'September' },
    { value: '10', label: 'October' },
    { value: '11', label: 'November' },
    { value: '12', label: 'December' },
  ]

  const years = Array.from({ length: 10 }, (_, i) => (new Date().getFullYear() - 5 + i).toString())

  const summaryCards = [
    { title: 'Total Customers', value: '4', icon: 'fas fa-users', iconBg: 'rgba(59, 130, 246, 0.1)', iconColor: '#3b82f6' },
    { title: 'Active Customers', value: '3', icon: 'fas fa-user-check', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22c55e' },
    { title: 'High Value Customers', value: '1', icon: 'fas fa-chart-line', iconBg: 'rgba(168, 85, 247, 0.1)', iconColor: '#a855f7' },
    { title: 'Recently Added (30d)', value: '3', icon: 'fas fa-flag', iconBg: 'rgba(249, 115, 22, 0.1)', iconColor: '#f97316' },
  ]

  const [customers, setCustomers] = useState([
    { name: 'John Smith', company: 'ABC Corp', phone: '+1 234-567-8900', email: 'john@abccorp.com', deals: 2, lastInteraction: '2026-04-15', status: 'Active', address: '123 Business Way, New York, NY 10001' },
    { name: 'Jane Doe', company: 'XYZ Ltd', phone: '+1 234-567-8901', email: 'jane@xyzitd.com', deals: 1, lastInteraction: '2026-04-10', status: 'Active', address: '456 Industrial Ave, Chicago, IL 60601' },
    { name: 'Bob Wilson', company: 'Global Industries', phone: '+1 234-567-8902', email: 'bob@globalind.com', deals: 2, lastInteraction: '2026-04-18', status: 'Active', address: '789 Enterprise Dr, Houston, TX 77001' },
    { name: 'Alice Brown', company: 'Tech Solutions', phone: '+1 234-567-8903', email: 'alice@techsolutions.com', deals: 0, lastInteraction: '2026-03-20', status: 'Inactive', address: '321 Innovation Blvd, San Francisco, CA 94101' },
  ])

  const handleApply = () => {
    setAppliedFilters({
      month: selectedMonth,
      year: selectedYear
    })
  }

  const handleReset = () => {
    setSelectedMonth('')
    setSelectedYear('')
    setSearchTerm('')
    setAppliedFilters({
      month: '',
      year: ''
    })
  }

  const handleNewCustomerChange = (e) => {
    const { name, value } = e.target
    setNewCustomer(prev => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    const customerToAdd = {
      ...newCustomer,
      deals: 0,
      lastInteraction: new Date().toISOString().split('T')[0]
    }
    setCustomers(prev => [...prev, customerToAdd])
    setShowModal(false)
    setNewCustomer({
      name: '',
      company: '',
      phone: '',
      email: '',
      address: '',
      status: 'Active'
    })
  }

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const date = new Date(c.lastInteraction)
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const year = date.getFullYear().toString()

    const matchesMonth = !appliedFilters.month || month === appliedFilters.month
    const matchesYear = !appliedFilters.year || year === appliedFilters.year

    return matchesSearch && matchesMonth && matchesYear
  })

  return (
    <div className="customers-page">
      <div className="flex-between mb-4" style={{ alignItems: 'flex-start', marginBottom: '32px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <div style={{ 
              width: '42px', 
              height: '42px', 
              borderRadius: '10px', 
              background: 'rgba(59, 130, 246, 0.1)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '1.25rem',
              color: '#3b82f6'
            }}>
              <i className="fas fa-users"></i>
            </div>
            <h1 style={{ fontSize: '2rem', fontWeight: '700', margin: 0 }}>Customers</h1>
          </div>
          <p className="text-muted" style={{ margin: 0 }}>Manage assigned customers, track relationship, communication, and sales activity.</p>
        </div>
      </div>

      <SummaryCards cards={summaryCards} />
      
      <div className="filter-section mt-4" style={{ marginBottom: '24px' }}>
        <div className="filter-grid" style={{ gridTemplateColumns: '2fr 1fr 1fr auto auto 1fr' }}>
          <div className="filter-group">
            <label>Search</label>
            <input 
              type="text" 
              className="form-control"
              placeholder="Name / Company / Email" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label>Month</label>
            <select 
              className="form-control" 
              value={selectedMonth} 
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              <option value="">All</option>
              {months.map(m => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Year</label>
            <select 
              className="form-control" 
              value={selectedYear} 
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <option value="">All</option>
              {years.map(y => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>
          <button className="btn btn-primary" style={{ height: '42px' }} onClick={handleApply}>Apply</button>
          <button className="btn btn-outline" style={{ height: '42px' }} onClick={handleReset}>Reset</button>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button 
              className="btn btn-primary" 
              style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus"></i> Add Customer
            </button>
          </div>
        </div>
      </div>
      
      <div className="card p-0" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Company</th>
              <th>Contact Number</th>
              <th>Email</th>
              <th>Total Deals</th>
              <th>Last Interaction Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map((c, i) => (
              <tr key={i}>
                <td>{c.name}</td>
                <td>{c.company}</td>
                <td>{c.phone}</td>
                <td>{c.email}</td>
                <td className="text-center">{c.deals}</td>
                <td>{c.lastInteraction}</td>
                <td>
                  <span className={`badge ${c.status === 'Active' ? 'badge-approved' : 'badge-absent'}`}>
                    {c.status}
                  </span>
                </td>
                <td>
                  <button 
                    className="btn btn-sm" 
                    style={{ color: '#3b82f6', background: 'transparent', display: 'flex', alignItems: 'center', gap: '6px' }}
                    onClick={() => setViewCustomer(c)}
                  >
                    <i className="fas fa-eye" style={{ fontSize: '0.8rem' }}></i> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {viewCustomer && (
        <div className="modal-overlay" onClick={() => setViewCustomer(null)}>
          <div className="modal-container" style={{ maxWidth: '600px', background: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ border: 'none', paddingBottom: '0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', width: '32px', height: '32px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-user"></i>
                </div>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Customer Details</h2>
              </div>
              <button 
                onClick={() => setViewCustomer(null)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.25rem' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Full Name</label>
                  <div style={{ fontSize: '1.125rem', fontWeight: '500', marginTop: '4px' }}>{viewCustomer.name}</div>
                </div>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Status</label>
                  <div style={{ marginTop: '4px' }}>
                    <span className={`badge ${viewCustomer.status === 'Active' ? 'badge-approved' : 'badge-absent'}`}>
                      {viewCustomer.status}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Company</label>
                <div style={{ fontSize: '1.125rem', fontWeight: '500', marginTop: '4px' }}>{viewCustomer.company}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Email Address</label>
                  <div style={{ fontSize: '1rem', marginTop: '4px' }}>{viewCustomer.email}</div>
                </div>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Contact Number</label>
                  <div style={{ fontSize: '1rem', marginTop: '4px' }}>{viewCustomer.phone}</div>
                </div>
              </div>

              <div>
                <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Address</label>
                <div style={{ fontSize: '1rem', marginTop: '4px' }}>{viewCustomer.address || 'No address provided'}</div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Total Deals</label>
                  <div style={{ fontSize: '1rem', marginTop: '4px' }}>{viewCustomer.deals}</div>
                </div>
                <div>
                  <label style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Last Interaction</label>
                  <div style={{ fontSize: '1rem', marginTop: '4px' }}>{viewCustomer.lastInteraction}</div>
                </div>
              </div>
            </div>
            <div className="modal-footer" style={{ border: 'none', background: 'transparent' }}>
              <button className="btn btn-outline" onClick={() => setViewCustomer(null)} style={{ padding: '8px 32px', borderRadius: '12px' }}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-container" style={{ maxWidth: '600px', background: '#1e293b' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header" style={{ border: 'none', paddingBottom: '0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', width: '32px', height: '32px', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className="fas fa-user-plus"></i>
                </div>
                <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Add New Customer</h2>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.25rem' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label>Customer Name</label>
                <input 
                  type="text" 
                  name="name"
                  className="form-control" 
                  placeholder="Full Name" 
                  value={newCustomer.name}
                  onChange={handleNewCustomerChange}
                />
              </div>
              <div className="form-group">
                <label>Company</label>
                <input 
                  type="text" 
                  name="company"
                  className="form-control" 
                  placeholder="Company Name" 
                  value={newCustomer.company}
                  onChange={handleNewCustomerChange}
                />
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input 
                  type="text" 
                  name="phone"
                  className="form-control" 
                  value={newCustomer.phone}
                  onChange={handleNewCustomerChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email"
                  className="form-control" 
                  placeholder="example@gmail.com" 
                  value={newCustomer.email}
                  onChange={handleNewCustomerChange}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea 
                  name="address"
                  className="form-control" 
                  style={{ minHeight: '100px', resize: 'vertical' }}
                  value={newCustomer.address}
                  onChange={handleNewCustomerChange}
                ></textarea>
              </div>
              <div className="form-group">
                <label>Status</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    name="status"
                    className="form-control" 
                    style={{ appearance: 'none' }}
                    value={newCustomer.status}
                    onChange={handleNewCustomerChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)', pointerEvents: 'none' }}></i>
                </div>
              </div>
            </div>
            <div className="modal-footer" style={{ border: 'none', background: 'transparent', gap: '12px' }}>
              <button className="btn btn-outline" onClick={() => setShowModal(false)} style={{ padding: '8px 32px', borderRadius: '12px' }}>
                Close
              </button>
              <button className="btn btn-primary" onClick={handleSave} style={{ padding: '8px 32px', borderRadius: '12px' }}>
                Save Customer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Customers