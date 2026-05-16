import React, { useState, useEffect } from 'react'

const LeaveRequest = () => {
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    leaveType: 'Vacation',
    dateFrom: '',
    dateTo: '',
    numberOfDays: 0,
    reason: '',
    attachment: null
  })

  const [filters, setFilters] = useState({
    status: 'All',
    month: 'All',
    year: 'All'
  })

  const leaveRequests = [
    { filed: '2026-01-03', type: 'Sick', range: '2026-01-05 to 2026-01-06', days: '2 days', status: 'Approved', remarks: 'Approved' },
    { filed: '2026-02-27', type: 'Sick', range: '2026-02-28 to 2026-03-01', days: '2 days', status: 'Approved', remarks: 'Approved, rest well' },
    { filed: '2026-03-10', type: 'Vacation', range: '2026-03-20 to 2026-03-20', days: '1 days', status: 'Rejected', remarks: 'Critical project week' },
    { filed: '2026-03-25', type: 'Vacation', range: '2026-04-10 to 2026-04-12', days: '3 days', status: 'Rejected', remarks: 'Peak season, reschedule' },
    { filed: '2026-01-20', type: 'Vacation', range: '2026-02-10 to 2026-02-15', days: '5 days', status: 'Pending', remarks: '—' },
    { filed: '2026-03-28', type: 'Emergency', range: '2026-04-01 to 2026-04-02', days: '2 days', status: 'Pending', remarks: '—' },
    { filed: '2026-04-15', type: 'Vacation', range: '2026-05-20 to 2026-05-25', days: '6 days', status: 'Pending', remarks: '—' },
    { filed: '2026-06-01', type: 'Emergency', range: '2026-06-15 to 2026-06-15', days: '1 day', status: 'Pending', remarks: '—' },
  ]

  const [filteredRequests, setFilteredRequests] = useState(leaveRequests)

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  useEffect(() => {
    if (formData.dateFrom && formData.dateTo) {
      const from = new Date(formData.dateFrom)
      const to = new Date(formData.dateTo)
      if (to >= from) {
        const diffTime = Math.abs(to - from)
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
        setFormData(prev => ({ ...prev, numberOfDays: diffDays }))
      } else {
        setFormData(prev => ({ ...prev, numberOfDays: 0 }))
      }
    } else {
      setFormData(prev => ({ ...prev, numberOfDays: 0 }))
    }
  }, [formData.dateFrom, formData.dateTo])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({ ...prev, [name]: value }))
  }

  const applyFilters = () => {
    let filtered = [...leaveRequests]

    if (filters.status !== 'All') {
      filtered = filtered.filter(req => req.status === filters.status)
    }

    if (filters.month !== 'All') {
      const monthIndex = months.indexOf(filters.month) + 1
      const monthStr = monthIndex < 10 ? `0${monthIndex}` : `${monthIndex}`
      filtered = filtered.filter(req => req.filed.split('-')[1] === monthStr)
    }

    if (filters.year !== 'All') {
      filtered = filtered.filter(req => req.filed.split('-')[0] === filters.year)
    }

    setFilteredRequests(filtered)
  }

  const resetFilters = () => {
    setFilters({
      status: 'All',
      month: 'All',
      year: 'All'
    })
    setFilteredRequests(leaveRequests)
  }

  const handleFileChange = (e) => {
    setFormData(prev => ({ ...prev, attachment: e.target.files[0] }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Submitting leave request:', formData)
    setShowModal(false)
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved':
        return {
          background: 'rgba(34, 197, 94, 0.1)',
          color: '#4ade80',
          border: '1px solid rgba(34, 197, 94, 0.4)',
          borderRadius: '20px',
          padding: '2px 16px',
          fontSize: '0.8rem',
          fontWeight: '500'
        }
      case 'Rejected':
        return {
          background: 'rgba(239, 68, 68, 0.1)',
          color: '#f87171',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          borderRadius: '20px',
          padding: '2px 16px',
          fontSize: '0.8rem',
          fontWeight: '500'
        }
      case 'Pending':
        return {
          background: 'rgba(249, 115, 22, 0.1)',
          color: '#fb923c',
          border: '1px solid rgba(249, 115, 22, 0.4)',
          borderRadius: '20px',
          padding: '2px 16px',
          fontSize: '0.8rem',
          fontWeight: '500'
        }
      default:
        return {}
    }
  }

  return (
    <div style={{ padding: '0px' }}>
      <div className="flex-between" style={{ marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Leave Request</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Submit new leave requests and track their status</p>
        </div>
        <button className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '8px', fontWeight: '600' }} onClick={() => setShowModal(true)}>
          <i className="fas fa-plus"></i>
          Submit Leave
        </button>
      </div>
      
      <div className="summary-grid-3" style={{ marginBottom: '32px', gap: '24px' }}>
        <div className="card" style={{ padding: '32px', textAlign: 'center', border: '1px solid var(--border-dark)' }}>
          <div style={{ color: 'var(--accent-blue)', fontSize: '2rem', marginBottom: '16px' }}>
            <i className="fas fa-umbrella-beach"></i>
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>Vacation Leave Remaining</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-blue)' }}>12 / 12</div>
        </div>
        <div className="card" style={{ padding: '32px', textAlign: 'center', border: '1px solid var(--border-dark)' }}>
          <div style={{ color: 'var(--accent-orange)', fontSize: '2rem', marginBottom: '16px' }}>
            <i className="fas fa-thermometer-half"></i>
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>Sick Leave Remaining</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent-orange)' }}>6 / 10</div>
        </div>
        <div className="card" style={{ padding: '32px', textAlign: 'center', border: '1px solid var(--border-dark)' }}>
          <div style={{ color: '#a855f7', fontSize: '2rem', marginBottom: '16px' }}>
            <i className="fas fa-chart-line"></i>
          </div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '12px' }}>Total Leaves Used</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#a855f7' }}>4</div>
        </div>
      </div>
      
      <div className="card" style={{ padding: '24px', border: '1px solid var(--border-dark)', background: 'transparent' }}>
        <div style={{ display: 'flex', gap: '16px', marginBottom: '24px', alignItems: 'flex-end' }}>
          <div style={{ flex: '1' }}>
            <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '8px' }}>Status</label>
            <select name="status" className="form-control" style={{ background: '#0f172a' }} value={filters.status} onChange={handleFilterChange}>
              <option value="All">All</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
          <div style={{ flex: '1' }}>
            <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '8px' }}>Month</label>
            <select name="month" className="form-control" style={{ background: '#0f172a' }} value={filters.month} onChange={handleFilterChange}>
              <option value="All">All</option>
              <option value="January">January</option>
              <option value="February">February</option>
              <option value="March">March</option>
              <option value="April">April</option>
              <option value="May">May</option>
              <option value="June">June</option>
              <option value="July">July</option>
              <option value="August">August</option>
              <option value="September">September</option>
              <option value="October">October</option>
              <option value="November">November</option>
              <option value="December">December</option>
            </select>
          </div>
          <div style={{ flex: '1' }}>
            <label style={{ display: 'block', color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '8px' }}>Year</label>
            <select name="year" className="form-control" style={{ background: '#0f172a' }} value={filters.year} onChange={handleFilterChange}>
              <option value="All">All</option>
              <option value="2026">2026</option>
              <option value="2025">2025</option>
            </select>
          </div>
          <button className="btn btn-primary" style={{ height: '42px', padding: '0 24px', borderRadius: '8px' }} onClick={applyFilters}>Apply</button>
          <button className="btn" style={{ height: '42px', padding: '0 24px', borderRadius: '8px', border: '1px solid var(--border-dark)', background: 'transparent', color: 'white' }} onClick={resetFilters}>Reset</button>
        </div>

        <div style={{ border: '1px solid var(--border-dark)', borderRadius: '12px', overflow: 'hidden' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Date Filed</th>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Leave Type</th>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Date Range</th>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Days</th>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Status</th>
                <th style={{ background: 'rgba(255,255,255,0.02)', padding: '16px' }}>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.map((req, i) => (
                <tr key={i}>
                  <td style={{ padding: '16px' }}>{req.filed}</td>
                  <td style={{ padding: '16px' }}>{req.type}</td>
                  <td style={{ padding: '16px' }}>{req.range}</td>
                  <td style={{ padding: '16px' }}>{req.days}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={getStatusStyle(req.status)}>
                      {req.status}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>{req.remarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', background: '#1a1f2e' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '32px 32px 8px 32px' }}>
              <h2 style={{ fontSize: '1.5rem' }}>Submit Leave Request</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ padding: '24px 32px' }}>
                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Leave Type</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="leaveType" 
                      className="form-control" 
                      value={formData.leaveType}
                      onChange={handleInputChange}
                      style={{ background: '#0f172a', appearance: 'none' }}
                    >
                      <option value="Vacation">Vacation</option>
                      <option value="Sick">Sick</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Maternity">Maternity Leave</option>
                      <option value="Paternity">Paternity Leave</option>
                      <option value="Bereavement">Bereavement Leave</option>
                      <option value="Compensatory">Compensatory Leave</option>
                      <option value="Study">Study Leave</option>
                      <option value="Unpaid">Unpaid Leave</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)', fontSize: '0.8rem' }}></i>
                  </div>
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Date From</label>
                  <input 
                    type="date" 
                    name="dateFrom" 
                    className="form-control" 
                    value={formData.dateFrom}
                    onChange={handleInputChange}
                    required
                    style={{ background: '#0f172a' }}
                  />
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Date To</label>
                  <input 
                    type="date" 
                    name="dateTo" 
                    className="form-control" 
                    value={formData.dateTo}
                    onChange={handleInputChange}
                    required
                    style={{ background: '#0f172a' }}
                  />
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Number of Days</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={formData.numberOfDays > 0 ? `${formData.numberOfDays} days` : 'Auto calculated'} 
                    readOnly 
                    style={{ background: '#0f172a', opacity: '0.6' }}
                  />
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Reason</label>
                  <textarea 
                    name="reason" 
                    className="form-control" 
                    rows="3" 
                    placeholder="Reason for leave"
                    value={formData.reason}
                    onChange={handleInputChange}
                    required
                    style={{ background: '#0f172a', resize: 'none' }}
                  ></textarea>
                </div>

                <div className="form-group">
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.875rem' }}>Attachment (optional)</label>
                  <div style={{ display: 'flex', alignItems: 'center', background: '#0f172a', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '4px' }}>
                    <label style={{ background: 'white', color: 'black', padding: '6px 12px', borderRadius: '4px', fontSize: '0.875rem', cursor: 'pointer', margin: '4px' }}>
                      Choose File
                      <input 
                        type="file" 
                        onChange={handleFileChange}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <span style={{ marginLeft: '8px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                      {formData.attachment ? formData.attachment.name : 'No file chosen'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px' }}>
                <button type="button" className="btn btn-outline" style={{ border: '1px solid var(--border-dark)', background: 'transparent', padding: '10px 24px', borderRadius: '8px' }} onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ background: 'var(--accent-blue)', color: 'white', padding: '10px 32px', borderRadius: '8px', fontWeight: '600' }}>Confirm</button>
              </div>
            </form>
          </div>
        </div>
      )}
  
    </div>
  )
}

export default LeaveRequest