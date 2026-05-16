import { useState, useRef } from 'react'
import SummaryCards from '../components/SummaryCards'

const Interactions = () => {
  const logDateInputRef = useRef(null)
  const scheduleDateInputRef = useRef(null)
  const editDateInputRef = useRef(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedType, setSelectedType] = useState('All Types')
  const [view, setView] = useState('timeline') // Defaulting to timeline as per user request to "make it the switch to timeline button like this"
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedInteraction, setSelectedInteraction] = useState(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showLogModal, setShowLogModal] = useState(false)
  const [logFormData, setLogFormData] = useState({
    type: 'Call',
    customer: 'ABC Corp',
    related: '',
    date: '2026-04-24',
    time: '10:30 AM',
    notes: '',
    followUp: false
  })
  const [scheduleFormData, setScheduleFormData] = useState({
    title: 'New Meeting',
    date: '2026-04-24',
    time: '02:00 PM',
    customer: '',
    notes: '',
    logAsInteraction: true
  })
  const [editFormData, setEditFormData] = useState({
    type: '',
    customer: '',
    related: '',
    date: '',
    time: '',
    notes: '',
    duration: '',
    outcome: '',
    followUp: false
  })

  const handleLogClick = () => {
    setLogFormData({
      type: 'Call',
      customer: 'ABC Corp',
      related: '',
      date: '24/04/2026',
      time: '10:30 AM',
      notes: '',
      followUp: false
    })
    setShowLogModal(true)
  }

  const handleLogInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setLogFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleLogSubmit = (e) => {
    e.preventDefault()
    console.log('Logged Interaction:', logFormData)
    setShowLogModal(false)
  }

  const handleScheduleClick = (inter = null) => {
    if (inter) {
      const [date, time, period] = inter.datetime.split(' ')
      setScheduleFormData({
        title: 'New Meeting',
        date: date,
        time: `${time} ${period}`,
        customer: inter.customer,
        notes: '',
        logAsInteraction: true
      })
    } else {
      setScheduleFormData({
        title: 'New Meeting',
        date: '24/04/2026',
        time: '02:00 PM',
        customer: '',
        notes: '',
        logAsInteraction: true
      })
    }
    setShowScheduleModal(true)
  }

  const handleScheduleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setScheduleFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleScheduleSubmit = (e) => {
    e.preventDefault()
    console.log('Scheduled Meeting:', scheduleFormData)
    setShowScheduleModal(false)
  }

  const handleEditClick = (inter) => {
    setSelectedInteraction(inter)
    // Parsing date and time from datetime string "2026-04-24 10:30 AM"
    const [date, time, period] = inter.datetime.split(' ')
    setEditFormData({
      type: inter.type,
      customer: inter.customer,
      related: inter.related,
      date: date,
      time: `${time} ${period}`,
      notes: inter.notes,
      duration: inter.duration.replace(' mins', '').replace('-', ''),
      outcome: inter.outcome === '-' ? '' : inter.outcome,
      followUp: false
    })
    setShowEditModal(true)
  }

  const handleDeleteClick = (inter) => {
    setSelectedInteraction(inter)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = () => {
    console.log('Deleting interaction:', selectedInteraction)
    setShowDeleteModal(false)
    setSelectedInteraction(null)
  }

  const handleEditInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setEditFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    console.log('Updated Interaction:', editFormData)
    setShowEditModal(false)
  }

  const summaryCards = [
    { title: 'Total Interactions', value: '8', icon: 'fas fa-comments', iconBg: 'rgba(59, 130, 246, 0.1)', iconColor: '#3b82f6' },
    { title: 'Calls', value: '3', icon: 'fas fa-phone-alt', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22c55e' },
    { title: 'Emails', value: '3', icon: 'fas fa-envelope', iconBg: 'rgba(249, 115, 22, 0.1)', iconColor: '#f97316' },
    { title: 'Meetings', value: '2', icon: 'fas fa-handshake', iconBg: 'rgba(168, 85, 247, 0.1)', iconColor: '#a855f7' },
  ]

  const interactions = [
    { datetime: '2026-04-24 10:30 AM', type: 'Call', customer: 'ABC Corp', related: 'Deal: ABC - ₱25,000', notes: 'Discussed proposal, client interested', duration: '15 mins', outcome: 'Connected' },
    { datetime: '2026-04-23 2:00 PM', type: 'Email', customer: 'XYZ Ltd', related: 'Lead: XYZ Lead', notes: 'Sent product catalog', duration: '-', outcome: '-' },
    { datetime: '2026-04-22 11:00 AM', type: 'Meeting', customer: 'Global Industries', related: 'Deal: Global ₱50,000', notes: 'Product demo with CTO', duration: '45 mins', outcome: 'Positive' },
    { datetime: '2026-04-21 3:15 PM', type: 'Call', customer: 'TechStart Inc', related: 'Lead: TechStart', notes: 'Follow-up on initial meeting', duration: '12 mins', outcome: 'Left voicemail' },
    { datetime: '2026-04-20 9:45 AM', type: 'Email', customer: 'FinServe', related: 'Deal: FinServe ₱30,000', notes: 'Sent contract draft for review', duration: '-', outcome: '-' },
    { datetime: '2026-04-19 1:00 PM', type: 'Meeting', customer: 'ABC Corp', related: 'Deal: ABC - ₱25,000', notes: 'Negotiation session with procurement', duration: '30 mins', outcome: 'Positive' },
    { datetime: '2026-04-18 11:00 AM', type: 'Call', customer: 'RetailPlus', related: '-', notes: 'Initial discovery call', duration: '20 mins', outcome: 'Connected' },
    { datetime: '2026-04-17 4:30 PM', type: 'Email', customer: 'Global Industries', related: 'Deal: Global ₱50,000', notes: 'Sent technical specifications', duration: '-', outcome: '-' },
  ]

  const filteredInteractions = interactions.filter(inter => {
    const matchesSearch = inter.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         inter.notes.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === 'All Types' || inter.type === selectedType
    return matchesSearch && matchesType
  })

  const groupedInteractions = filteredInteractions.reduce((acc, inter) => {
    if (!acc[inter.customer]) {
      acc[inter.customer] = []
    }
    acc[inter.customer].push(inter)
    return acc
  }, {})

  return (
    <div className="interactions-page">
      <div className="mb-4" style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Interactions</h1>
        <p className="text-muted" style={{ margin: 0 }}>Log calls, emails, meetings – link to deals/leads</p>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        <button 
          className="btn btn-outline" 
          style={{ background: '#111827', border: '1px solid var(--border-dark)', color: 'white' }}
          onClick={() => setView(view === 'table' ? 'timeline' : 'table')}
        >
          <i className={view === 'table' ? "fas fa-clock" : "fas fa-table"}></i> {view === 'table' ? 'Switch to Timeline' : 'Switch to Table'}
        </button>
        <button className="btn btn-outline" style={{ background: '#111827', border: '1px solid var(--border-dark)', color: 'white' }}>
          <i className="fas fa-file-csv"></i> Export CSV
        </button>
        <button className="btn btn-primary" style={{ background: '#3b82f6' }} onClick={() => handleScheduleClick()}>
          <i className="fas fa-calendar-plus"></i> Schedule Meeting
        </button>
        <button className="btn btn-primary" onClick={() => handleLogClick()}>
          <i className="fas fa-plus"></i> Log Interaction
        </button>
      </div>

      <SummaryCards cards={summaryCards} />

      <div className="filter-section mt-4" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: '1', maxWidth: '400px' }}>
            <i className="fas fa-search" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search customer..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '44px', borderRadius: '40px', background: '#111827', border: '1px solid #1f2937' }}
            />
          </div>
          <div style={{ position: 'relative', width: '200px' }}>
            <select 
              className="form-control" 
              style={{ borderRadius: '40px', background: '#111827', border: '1px solid #1f2937', appearance: 'none', paddingRight: '40px' }}
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              <option>All Types</option>
              <option value="Call">Call</option>
              <option value="Email">Email</option>
              <option value="Meeting">Meeting</option>
            </select>
            <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
          </div>
        </div>
      </div>

      {view === 'table' ? (
        <div className="card p-0" style={{ overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date Time</th>
                <th>Type</th>
                <th>Customer</th>
                <th>Related</th>
                <th>Notes</th>
                <th>Duration</th>
                <th>Outcome</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredInteractions.map((inter, i) => (
                <tr key={i}>
                  <td style={{ fontSize: '0.8rem' }}>{inter.datetime}</td>
                  <td>{inter.type}</td>
                  <td>{inter.customer}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{inter.related}</td>
                  <td style={{ maxWidth: '250px', fontSize: '0.85rem' }}>{inter.notes}</td>
                  <td>{inter.duration}</td>
                  <td>{inter.outcome}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button 
                        onClick={() => handleEditClick(inter)}
                        style={{ background: 'transparent', border: 'none', color: '#3b82f6', cursor: 'pointer', padding: 0 }}
                      >
                        <i className="fas fa-edit" style={{ fontSize: '1.1rem' }}></i>
                      </button>
                      <button 
                        onClick={() => handleScheduleClick(inter)}
                        style={{ background: 'transparent', border: 'none', color: '#3b82f6', cursor: 'pointer', padding: 0 }}
                      >
                        <i className="fas fa-calendar-plus" style={{ fontSize: '1.1rem' }}></i>
                      </button>
                      <button 
                        onClick={() => handleDeleteClick(inter)}
                        style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer', padding: 0 }}
                      >
                        <i className="fas fa-trash-alt" style={{ fontSize: '1.1rem' }}></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="timeline-view">
          {Object.entries(groupedInteractions).map(([customer, inters]) => (
            <div key={customer} style={{ marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <div style={{ width: '4px', height: '24px', background: '#3b82f6', borderRadius: '2px' }}></div>
                <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '600' }}>{customer}</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {inters.map((inter, idx) => (
                  <div key={idx} className="interaction-card" style={{ 
                    background: '#111827', 
                    border: '1px solid #1f2937', 
                    borderRadius: '12px', 
                    padding: '20px',
                    position: 'relative'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <span style={{ 
                          padding: '4px 12px', 
                          borderRadius: '20px', 
                          fontSize: '0.75rem', 
                          fontWeight: '600',
                          background: inter.type === 'Call' ? 'rgba(59, 130, 246, 0.1)' : 
                                     inter.type === 'Meeting' ? 'rgba(245, 158, 11, 0.1)' : 
                                     'rgba(34, 197, 94, 0.1)',
                          color: inter.type === 'Call' ? '#60a5fa' : 
                                 inter.type === 'Meeting' ? '#fbbf24' : 
                                 '#4ade80',
                          border: `1px solid ${
                            inter.type === 'Call' ? 'rgba(59, 130, 246, 0.2)' : 
                            inter.type === 'Meeting' ? 'rgba(245, 158, 11, 0.2)' : 
                            'rgba(34, 197, 94, 0.2)'
                          }`
                        }}>
                          {inter.type}
                        </span>
                        <span style={{ fontSize: '0.85rem', color: '#94a3b8' }}>{inter.datetime}</span>
                      </div>
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={() => handleScheduleClick(inter)}
                          style={{ background: 'transparent', border: 'none', color: '#3b82f6', cursor: 'pointer' }}
                        >
                          <i className="fas fa-calendar-plus"></i>
                        </button>
                        <button 
                          onClick={() => handleDeleteClick(inter)}
                          style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                    <h4 style={{ margin: '0 0 8px 0', fontSize: '1.1rem', fontWeight: '600', color: 'white' }}>{inter.notes}</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.85rem', color: '#94a3b8' }}>
                      <div>Related: <span style={{ color: '#e2e8f0' }}>{inter.related}</span></div>
                      <div style={{ display: 'flex', gap: '16px' }}>
                        {inter.duration !== '-' && (
                          <div>Duration: <span style={{ color: '#e2e8f0' }}>{inter.duration}</span></div>
                        )}
                        {inter.outcome !== '-' && (
                          <div>Outcome: <span style={{ color: '#e2e8f0' }}>{inter.outcome}</span></div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      
      {showLogModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', background: '#1a1f2e', borderRadius: '16px', border: '1px solid #334155', padding: '32px' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Log Interaction</h2>
              <button 
                onClick={() => setShowLogModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleLogSubmit}>
              <div className="modal-body" style={{ padding: 0 }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Type</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="type"
                      className="form-control" 
                      value={logFormData.type}
                      onChange={handleLogInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="Call">Call</option>
                      <option value="Email">Email</option>
                      <option value="Meeting">Meeting</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Customer</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="customer"
                      className="form-control" 
                      value={logFormData.customer}
                      onChange={handleLogInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="ABC Corp">ABC Corp</option>
                      <option value="XYZ Ltd">XYZ Ltd</option>
                      <option value="Global Industries">Global Industries</option>
                      <option value="TechStart Inc">TechStart Inc</option>
                      <option value="FinServe">FinServe</option>
                      <option value="RetailPlus">RetailPlus</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Related To (Deal/Lead)</label>
                  <input 
                    type="text" 
                    name="related"
                    className="form-control" 
                    placeholder="e.g., Deal: ABC Corp ₱ 25,00"
                    value={logFormData.related}
                    onChange={handleLogInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Date</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      name="date"
                      className="form-control" 
                      value={logFormData.date}
                      onChange={handleLogInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                    <i className="fas fa-calendar" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Time</label>
                  <input 
                    type="text" 
                    name="time"
                    className="form-control" 
                    value={logFormData.time}
                    onChange={handleLogInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="2"
                    value={logFormData.notes}
                    onChange={handleLogInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="checkbox" 
                    name="followUp"
                    checked={logFormData.followUp}
                    onChange={handleLogInputChange}
                    id="followUpInteraction"
                    style={{ width: '16px', height: '16px', accentColor: '#3b82f6' }}
                  />
                  <label htmlFor="followUpInteraction" style={{ color: 'var(--text-primary)', fontSize: '0.9rem', cursor: 'pointer' }}>Create follow-up task</label>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: 0, display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn" 
                  onClick={() => setShowLogModal(false)}
                  style={{ background: '#1f2937', border: '1px solid #334155', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ background: '#3b82f6', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showScheduleModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', background: '#1a1f2e', borderRadius: '16px', border: '1px solid #334155', padding: '32px' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 24px 0' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Schedule Meeting</h2>
            </div>
            
            <form onSubmit={handleScheduleSubmit}>
              <div className="modal-body" style={{ padding: 0 }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Meeting Title</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="title"
                      className="form-control" 
                      value={scheduleFormData.title}
                      onChange={handleScheduleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="New Meeting">New Meeting</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Discovery">Discovery</option>
                      <option value="Demo">Demo</option>
                      <option value="Negotiation">Negotiation</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Date</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      name="date"
                      className="form-control" 
                      value={scheduleFormData.date}
                      onChange={handleScheduleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                    <i className="fas fa-calendar" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Time</label>
                  <input 
                    type="text" 
                    name="time"
                    className="form-control" 
                    value={scheduleFormData.time}
                    onChange={handleScheduleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Customer</label>
                  <input 
                    type="text" 
                    name="customer"
                    className="form-control" 
                    value={scheduleFormData.customer}
                    onChange={handleScheduleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="2"
                    value={scheduleFormData.notes}
                    onChange={handleScheduleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="checkbox" 
                    name="logAsInteraction"
                    checked={scheduleFormData.logAsInteraction}
                    onChange={handleScheduleInputChange}
                    id="logAsInteraction"
                    style={{ width: '16px', height: '16px', accentColor: '#3b82f6' }}
                  />
                  <label htmlFor="logAsInteraction" style={{ color: 'var(--text-primary)', fontSize: '0.9rem', cursor: 'pointer' }}>Also log as meeting interaction</label>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: 0, display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn" 
                  onClick={() => setShowScheduleModal(false)}
                  style={{ background: '#1f2937', border: '1px solid #334155', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ background: '#3b82f6', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', background: '#1a1f2e', borderRadius: '16px', border: '1px solid #334155', padding: '32px' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Edit Interaction</h2>
              <button 
                onClick={() => setShowEditModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#94a3b8', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body" style={{ padding: 0 }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Type</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="type"
                      className="form-control" 
                      value={editFormData.type}
                      onChange={handleEditInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="Call">Call</option>
                      <option value="Email">Email</option>
                      <option value="Meeting">Meeting</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Customer</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="customer"
                      className="form-control" 
                      value={editFormData.customer}
                      onChange={handleEditInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="ABC Corp">ABC Corp</option>
                      <option value="XYZ Ltd">XYZ Ltd</option>
                      <option value="Global Industries">Global Industries</option>
                      <option value="TechStart Inc">TechStart Inc</option>
                      <option value="FinServe">FinServe</option>
                      <option value="RetailPlus">RetailPlus</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Related To (Deal/Lead)</label>
                  <input 
                    type="text" 
                    name="related"
                    className="form-control" 
                    value={editFormData.related}
                    onChange={handleEditInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Date</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="text" 
                      name="date"
                      className="form-control" 
                      value={editFormData.date}
                      onChange={handleEditInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                    <i className="fas fa-calendar" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Time</label>
                  <input 
                    type="text" 
                    name="time"
                    className="form-control" 
                    value={editFormData.time}
                    onChange={handleEditInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="2"
                    value={editFormData.notes}
                    onChange={handleEditInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Duration (minutes)</label>
                  <input 
                    type="text" 
                    name="duration"
                    className="form-control" 
                    value={editFormData.duration}
                    onChange={handleEditInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Outcome</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="outcome"
                      className="form-control" 
                      value={editFormData.outcome}
                      onChange={handleEditInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="">Select Outcome</option>
                      <option value="Connected">Connected</option>
                      <option value="Positive">Positive</option>
                      <option value="Left voicemail">Left voicemail</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="checkbox" 
                    name="followUp"
                    checked={editFormData.followUp}
                    onChange={handleEditInputChange}
                    id="followUp"
                    style={{ width: '16px', height: '16px', accentColor: '#3b82f6' }}
                  />
                  <label htmlFor="followUp" style={{ color: 'var(--text-primary)', fontSize: '0.9rem', cursor: 'pointer' }}>Create follow-up task</label>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: 0, display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn" 
                  onClick={() => setShowEditModal(false)}
                  style={{ background: 'transparent', border: '1px solid #334155', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '500' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ background: '#3b82f6', color: 'white', padding: '10px 24px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Confirm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '450px', background: '#1a1f2e', borderRadius: '16px', border: '1px solid #334155', padding: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '20px', color: 'white' }}>Delete Deal</h2>
            <p style={{ color: '#94a3b8', marginBottom: '32px', lineHeight: '1.5' }}>
              Delete interaction with {selectedInteraction?.customer} on {selectedInteraction?.datetime.split(' ')[0]}? This cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setShowDeleteModal(false)}
                style={{ 
                  background: 'transparent', 
                  border: '1px solid #334155', 
                  color: 'white', 
                  padding: '10px 24px', 
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteConfirm}
                style={{ 
                  background: '#ef4444', 
                  border: 'none', 
                  color: 'white', 
                  padding: '10px 24px', 
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Interactions