import { useState } from 'react'

const Attendance = () => {
  const [logs, setLogs] = useState([
    { date: '2026-01-26', checkIn: '09:00 AM', checkOut: '05:30 PM', hours: '8.5', status: 'Present', lateReason: '-', overtime: '0.5' },
    { date: '2026-01-25', checkIn: '09:10 AM', checkOut: '05:20 PM', hours: '8.17', status: 'Late', lateReason: 'Heavy traffic', overtime: '0' },
    { date: '2026-01-24', checkIn: '09:00 AM', checkOut: '05:00 PM', hours: '8', status: 'Present', lateReason: '-', overtime: '0' },
    { date: '2026-01-23', checkIn: '08:50 AM', checkOut: '06:00 PM', hours: '9.17', status: 'Present', lateReason: '-', overtime: '1.17' },
    { date: '2026-01-22', checkIn: '09:30 AM', checkOut: '05:30 PM', hours: '8', status: 'Late', lateReason: "Doctor's appointment", overtime: '0' },
    { date: '2026-01-21', checkIn: '09:00 AM', checkOut: '05:15 PM', hours: '8.25', status: 'Present', lateReason: '-', overtime: '0.25' },
    { date: '2026-01-20', checkIn: '09:00 AM', checkOut: '05:00 PM', hours: '8', status: 'Present', lateReason: '-', overtime: '0' },
    { date: '2026-01-19', checkIn: '09:15 AM', checkOut: '05:30 PM', hours: '8.25', status: 'Late', lateReason: 'Traffic', overtime: '0.25' },
    { date: '2026-01-18', checkIn: '--:-- --', checkOut: '--:-- --', hours: '0', status: 'Absent', lateReason: 'Sick leave (approved)', overtime: '0' },
    { date: '2026-01-17', checkIn: '--:-- --', checkOut: '--:-- --', hours: '0', status: 'Absent', lateReason: 'Weekend', overtime: '0' },
    { date: '2026-01-16', checkIn: '09:00 AM', checkOut: '05:30 PM', hours: '8.5', status: 'Present', lateReason: '-', overtime: '0.5' },
    { date: '2026-01-15', checkIn: '09:00 AM', checkOut: '05:30 PM', hours: '8.5', status: 'Present', lateReason: '-', overtime: '0.5' },
    { date: '2026-01-14', checkIn: '--:-- --', checkOut: '--:-- --', hours: '0', status: 'Absent', lateReason: 'Weekend', overtime: '0' },
    { date: '2026-01-13', checkIn: '09:00 AM', checkOut: '05:00 PM', hours: '8', status: 'Present', lateReason: '-', overtime: '0' },
    { date: '2026-01-12', checkIn: '09:30 AM', checkOut: '05:30 PM', hours: '8', status: 'Late', lateReason: 'Appointment', overtime: '0' },
  ])

  const [calendarDays, setCalendarDays] = useState([
    { day: null }, { day: null }, { day: null }, { day: null }, { day: 1 }, { day: 2 }, { day: 3 },
    { day: 4 }, { day: 5 }, { day: 6 }, { day: 7 }, { day: 8 }, { day: 9 }, { day: 10 },
    { day: 11 }, { day: 12, status: 'late' }, { day: 13, status: 'present' }, { day: 14, status: 'absent' }, { day: 15, status: 'present' }, { day: 16, status: 'present' }, { day: 17, status: 'absent' },
    { day: 18, status: 'absent' }, { day: 19, status: 'late' }, { day: 20, status: 'present' }, { day: 21, status: 'present' }, { day: 22, status: 'late' }, { day: 23, status: 'present' }, { day: 24, status: 'present' },
    { day: 25, status: 'late' }, { day: 26, status: 'present' }, { day: 27 }, { day: 28 }, { day: 29 }, { day: 30 }, { day: 31 },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false)
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const [selectedLog, setSelectedLog] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [formData, setFormData] = useState({
    date: '',
    checkIn: '',
    checkOut: '',
    reason: '',
    overtime: ''
  })
  const [filterData, setFilterData] = useState({
    startDate: '2026-01-01',
    endDate: '2026-01-31'
  })

  const handleDayClick = (day) => {
    if (day) {
      const dateStr = `2026-01-${day.toString().padStart(2, '0')}`
      setSelectedDate(dateStr)
      const log = logs.find(l => l.date === dateStr)
      setSelectedLog(log || null)
      setIsDetailsModalOpen(true)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleFilterChange = (e) => {
    const { name, value } = e.target
    setFilterData({ ...filterData, [name]: value })
  }

  const openManualEntry = (e) => {
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }
    setFormData({
      date: new Date().toISOString().split('T')[0],
      checkIn: '',
      checkOut: '',
      reason: '',
      overtime: ''
    })
    setIsModalOpen(true)
  }

  const handleConfirm = () => {
    if (selectedLog && logs.some(l => l.date === selectedLog.date)) {
      // Update existing log
      setLogs(logs.map(l => l.date === selectedLog.date ? {
        ...l,
        date: formData.date,
        checkIn: formData.checkIn || '--:-- --',
        checkOut: formData.checkOut || '--:-- --',
        lateReason: formData.reason || '-',
        overtime: formData.overtime || '0'
      } : l))
    } else {
      // Add new log entry
      const newLog = {
        date: formData.date,
        checkIn: formData.checkIn || '--:-- --',
        checkOut: formData.checkOut || '--:-- --',
        hours: '8', // Mock calculation
        status: 'Present',
        lateReason: formData.reason || '-',
        overtime: formData.overtime || '0'
      }
      setLogs([newLog, ...logs])
    }
    setIsModalOpen(false)
    setSelectedLog(null)
    setFormData({ date: '', checkIn: '', checkOut: '', reason: '', overtime: '' })
  }

  const handleEdit = () => {
    if (selectedLog) {
      setFormData({
        date: selectedLog.date,
        checkIn: selectedLog.checkIn,
        checkOut: selectedLog.checkOut,
        reason: selectedLog.lateReason,
        overtime: selectedLog.overtime
      })
      setIsDetailsModalOpen(false)
      setIsModalOpen(true)
    }
  }

  const handleDelete = () => {
    if (selectedLog) {
      const dayToDelete = parseInt(selectedLog.date.split('-')[2])
      setCalendarDays(calendarDays.map(item => 
        item.day === dayToDelete ? { ...item, status: 'deleted' } : item
      ))
      setLogs(logs.filter(l => l.date !== selectedLog.date))
      setIsDetailsModalOpen(false)
      setSelectedLog(null)
    }
  }

  return (
    <div className="attendance-page" style={{ position: 'relative', zIndex: 1 }}>
      <div className="flex-between" style={{ marginBottom: '8px' }}>
        <h1>My Attendance</h1>
      </div>
      <p className="text-muted">View logs, calendar, and manage your attendance records.</p>

      <div className="flex-between" style={{ margin: '24px 0', gap: '16px', justifyContent: 'flex-start', position: 'relative', zIndex: 10 }}>
        <button className="btn btn-primary" onClick={openManualEntry}>
          <i className="fas fa-calendar-alt"></i> Manual Entry
        </button>
        <button className="btn btn-outline" onClick={() => setIsFilterModalOpen(true)}>
          <i className="fas fa-filter"></i> Filter Dates
        </button>
      </div>

      <div className="summary-grid-5">
        <div className="card attendance-card-vertical">
          <div className="icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)' }}>
            <i className="fas fa-calendar-week"></i>
          </div>
          <h3>Total Days</h3>
          <div className="value">7</div>
        </div>
        <div className="card attendance-card-vertical">
          <div className="icon-wrapper" style={{ background: 'rgba(34, 197, 94, 0.1)', color: 'var(--accent-green)' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <h3>Present</h3>
          <div className="value" style={{ color: 'var(--accent-green)' }}>4</div>
        </div>
        <div className="card attendance-card-vertical">
          <div className="icon-wrapper" style={{ background: 'rgba(249, 115, 22, 0.1)', color: 'var(--accent-orange)' }}>
            <i className="fas fa-clock"></i>
          </div>
          <h3>Late</h3>
          <div className="value" style={{ color: 'var(--accent-orange)' }}>2</div>
        </div>
        <div className="card attendance-card-vertical">
          <div className="icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-red)' }}>
            <i className="fas fa-times-circle"></i>
          </div>
          <h3>Absent</h3>
          <div className="value" style={{ color: 'var(--accent-red)' }}>1</div>
        </div>
        <div className="card attendance-card-vertical">
          <div className="icon-wrapper" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#a855f7' }}>
            <i className="fas fa-hourglass-half"></i>
          </div>
          <h3>Pending</h3>
          <div className="value" style={{ color: '#a855f7' }}>0</div>
        </div>
      </div>

      <div className="summary-grid-2">
        <div className="card summary-card">
          <div className="icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)' }}>
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="summary-info">
            <div className="flex-between">
              <h3>Total Days</h3>
            </div>
            <div className="summary-value">1.3</div>
          </div>
        </div>
        <div className="card summary-card">
          <div className="icon-wrapper" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--accent-red)' }}>
            <i className="fas fa-hourglass-end"></i>
          </div>
          <div className="summary-info">
            <div className="flex-between">
              <h3>Total Undertime (hrs)</h3>
            </div>
            <div className="summary-value">0.0</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '24px' }}>
        <div className="card-title" style={{ marginBottom: '24px' }}>
          <i className="fas fa-calendar-alt" style={{ color: 'var(--accent-blue)' }}></i>
          Attendance Calendar
        </div>
        
        <div className="calendar-header">
          <button className="btn btn-outline btn-sm"><i className="fas fa-chevron-left"></i> Prev</button>
          <div className="calendar-month">January 2026</div>
          <button className="btn btn-outline btn-sm">Next <i className="fas fa-chevron-right"></i></button>
        </div>

        <div className="calendar-grid">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="calendar-weekday">{day}</div>
          ))}
          {calendarDays.map((item, index) => (
            <div 
              key={index} 
              className={`calendar-day ${!item.day ? 'empty' : ''} ${item.status || ''} ${item.day === 26 ? 'today' : ''}`}
              onClick={() => handleDayClick(item.day)}
              style={{ cursor: item.day ? 'pointer' : 'default' }}
            >
              {item.day}
            </div>
          ))}
        </div>

        <div className="calendar-legend">
          <div className="legend-item"><div className="legend-color" style={{ background: 'var(--accent-green)' }}></div> Present</div>
          <div className="legend-item"><div className="legend-color" style={{ background: 'var(--accent-orange)' }}></div> Late</div>
          <div className="legend-item"><div className="legend-color" style={{ background: 'var(--accent-red)' }}></div> Absent</div>
          <div className="legend-item"><div className="legend-color" style={{ background: '#a855f7' }}></div> Pending</div>
          <div className="legend-item"><div className="legend-color" style={{ background: 'var(--accent-blue)' }}></div> Today. Click any day for details.</div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <i className="fas fa-list" style={{ color: 'var(--accent-blue)' }}></i>
            Attendance Logs
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-outline btn-sm"><i className="fas fa-file-csv"></i> CSV</button>
            <button className="btn btn-outline btn-sm"><i className="fas fa-file-pdf"></i> PDF</button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Hours</th>
                <th>Status</th>
                <th>Late Reason</th>
                <th>Overtime</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, i) => (
                <tr 
                  key={i} 
                  onClick={() => {
                    setSelectedLog(log)
                    setSelectedDate(log.date)
                    setIsDetailsModalOpen(true)
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <td>{log.date}</td>
                  <td>{log.checkIn}</td>
                  <td>{log.checkOut}</td>
                  <td>{log.hours}</td>
                  <td>
                    <span className={`status-badge status-${log.status.toLowerCase()}`}>
                      {log.status}
                    </span>
                  </td>
                  <td>{log.lateReason}</td>
                  <td>{log.overtime}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <i className="fas fa-calendar-alt" style={{ color: 'var(--accent-blue)', fontSize: '1.5rem' }}></i>
              <h2>Add Manual Attendance</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Date</label>
                <div className="date-input-wrapper">
                  <input 
                    type="date" 
                    name="date"
                    className="form-control date-input" 
                    value={formData.date}
                    onChange={handleInputChange}
                  />
                  <i className="fas fa-calendar-alt"></i>
                </div>
              </div>
              <div className="form-group">
                <label>Check In Time</label>
                <input 
                  type="time" 
                  name="checkIn"
                  className="form-control" 
                  value={formData.checkIn}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Check Out Time (optional)</label>
                <input 
                  type="time" 
                  name="checkOut"
                  className="form-control" 
                  value={formData.checkOut}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Reason (if late or absent)</label>
                <input 
                  type="text" 
                  name="reason"
                  className="form-control" 
                  placeholder="e.g., Forgot to check in"
                  value={formData.reason}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Overtime (hours)</label>
                <input 
                  type="number" 
                  name="overtime"
                  className="form-control"
                  value={formData.overtime}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline btn-lg" onClick={() => {
                setIsModalOpen(false)
                setSelectedLog(null)
              }}>Cancel</button>
              <button className="btn btn-primary btn-lg" onClick={handleConfirm}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {isDetailsModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '450px' }}>
            <div className="modal-header">
              <i className="fas fa-calendar-alt" style={{ color: 'var(--accent-blue)', fontSize: '1.2rem' }}></i>
              <h2 style={{ fontSize: '1.2rem' }}>Attendance Details - {selectedLog ? selectedLog.date : selectedDate}</h2>
            </div>
            <div className="modal-body" style={{ padding: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                  <span style={{ color: '#94a3b8' }}>Date:</span>
                  <span style={{ fontWeight: '600' }}>{selectedLog ? selectedLog.date : selectedDate}</span>
                </div>
                
                {selectedLog ? (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Check In:</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.checkIn}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Check Out:</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.checkOut}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Hours:</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.hours}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Status:</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.status}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Late Reason:</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.lateReason}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                      <span style={{ color: '#94a3b8' }}>Overtime (hrs):</span>
                      <span style={{ fontWeight: '600' }}>{selectedLog.overtime}</span>
                    </div>

                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                      <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleEdit}>Edit</button>
                      <button className="btn btn-danger" style={{ flex: 1, backgroundColor: '#ef4444', border: 'none' }} onClick={handleDelete}>Delete</button>
                    </div>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px 0' }}>
                    <p style={{ color: '#f59e0b', marginBottom: '24px', fontSize: '0.95rem' }}>No attendance record found for this date.</p>
                    <button 
                      className="btn btn-primary" 
                      style={{ width: '100%', padding: '12px', borderRadius: '8px' }}
                      onClick={() => {
                        setFormData({ ...formData, date: selectedDate })
                        setIsDetailsModalOpen(false)
                        setIsModalOpen(true)
                      }}
                    >
                      Add Manual Entry
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="modal-footer" style={{ borderTop: 'none', paddingTop: '0' }}>
              <button className="btn btn-outline" style={{ padding: '8px 20px', fontSize: '0.9rem' }} onClick={() => setIsDetailsModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem' }} onClick={() => setIsDetailsModalOpen(false)}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {isFilterModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '400px' }}>
            <div className="modal-header">
              <i className="fas fa-calendar-alt" style={{ color: 'var(--accent-blue)', fontSize: '1.5rem' }}></i>
              <h2>Set Date Range</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Start Date</label>
                <div className="date-input-wrapper">
                  <input 
                    type="date" 
                    name="startDate"
                    className="form-control date-input" 
                    value={filterData.startDate}
                    onChange={handleFilterChange}
                  />
                  <i className="fas fa-calendar-alt"></i>
                </div>
              </div>
              <div className="form-group">
                <label>End Date</label>
                <div className="date-input-wrapper">
                  <input 
                    type="date" 
                    name="endDate"
                    className="form-control date-input" 
                    value={filterData.endDate}
                    onChange={handleFilterChange}
                  />
                  <i className="fas fa-calendar-alt"></i>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setIsFilterModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setIsFilterModalOpen(false)}>Confirm</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Attendance
