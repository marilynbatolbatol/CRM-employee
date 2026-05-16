import { useState } from 'react'
import SummaryCards from '../components/SummaryCards'
import QuickActions from '../components/QuickActions'
import TimeTracker from '../components/TimeTracker'
import DashboardListCard from '../components/ScheduleCard'

const Dashboard = () => {
  const [showAddLeadModal, setShowAddLeadModal] = useState(false)
  const [showLogInteractionModal, setShowLogInteractionModal] = useState(false)
  const [showLeaveModal, setShowLeaveModal] = useState(false)
  const [showTaskModal, setShowTaskModal] = useState(false)
  const [showReportModal, setShowReportModal] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    source: 'Website'
  })

  const [interactionData, setInteractionData] = useState({
    clientName: '',
    type: 'Call',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  })

  const [leaveData, setLeaveData] = useState({
    type: 'Annual Leave',
    startDate: '',
    endDate: '',
    reason: ''
  })

  const [taskData, setTaskData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'High',
    linkTo: '--None--'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleInteractionChange = (e) => {
    const { name, value } = e.target
    setInteractionData(prev => ({ ...prev, [name]: value }))
  }

  const handleLeaveChange = (e) => {
    const { name, value } = e.target
    setLeaveData(prev => ({ ...prev, [name]: value }))
  }

  const handleTaskChange = (e) => {
    const { name, value } = e.target
    setTaskData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('New Lead:', formData)
    setShowAddLeadModal(false)
    setFormData({
      fullName: '',
      company: '',
      email: '',
      phone: '',
      source: 'Website'
    })
  }

  const handleInteractionSubmit = (e) => {
    e.preventDefault()
    console.log('New Interaction:', interactionData)
    setShowLogInteractionModal(false)
    setInteractionData({
      clientName: '',
      type: 'Call',
      date: new Date().toISOString().split('T')[0],
      notes: ''
    })
  }

  const handleLeaveSubmit = (e) => {
    e.preventDefault()
    console.log('Leave Request:', leaveData)
    setShowLeaveModal(false)
    setLeaveData({
      type: 'Annual Leave',
      startDate: '',
      endDate: '',
      reason: ''
    })
  }

  const handleTaskSubmit = (e) => {
    e.preventDefault()
    console.log('New Task:', taskData)
    setShowTaskModal(false)
    setTaskData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'High',
      linkTo: '--None--'
    })
  }

  const handleScheduleAction = (item) => {
    alert(`Action for ${item.title}: Joining ${item.subtitle}`)
  }

  const summaryCards = [
    { 
      title: 'Today', 
      subtitle: 'Attendance', 
      value: 'Present', 
      extra: '09:00 AM', 
      icon: 'fas fa-clock', 
      iconBg: 'rgba(34, 197, 94, 0.1)', 
      iconColor: '#22c55e',
      valueColor: '#22c55e'
    },
    { 
      title: 'Left', 
      subtitle: 'Leave Balance', 
      value: '12 days', 
      extra: 'Next Payroll: Apr 30, 2024', 
      icon: 'fas fa-umbrella-beach', 
      iconBg: 'rgba(59, 130, 246, 0.1)', 
      iconColor: '#3b82f6' 
    },
    { 
      title: 'Active', 
      subtitle: 'Leads & Deals', 
      value: '8/5', 
      extra: 'Pipeline: ₱2,450,000', 
      icon: 'fas fa-chart-line', 
      iconBg: 'rgba(59, 130, 246, 0.1)', 
      iconColor: '#3b82f6' 
    },
    { 
      title: 'Pending', 
      subtitle: 'My Tasks', 
      value: '6 pending', 
      extra: 'High: 3 | Overdue: 1', 
      icon: 'fas fa-list-ul', 
      iconBg: 'rgba(245, 158, 11, 0.1)', 
      iconColor: '#F59E0B',
      valueColor: '#F59E0B'
    },
  ]

  const scheduleItems = [
    { time: '10:00 AM', title: 'Meeting with ABC Corp', subtitle: 'Virtual - Zoom', button: 'Join' },
    { time: '02:00 PM', title: 'Call with XYZ Ltd', subtitle: 'Phone', button: 'Join' },
    { time: '04:30 PM', title: 'Team Sync', subtitle: 'Weekly sales review', button: 'Join' },
  ]

  const leaveRequests = [
    { title: 'Annual Leave (Feb 10 - Feb 15)', subtitle: '5 days', badge: 'Pending' },
    { title: 'Sick Leave (Jan 5 - Jan 6)', subtitle: '2 days', badge: 'Approved' },
  ]

  const recentActivities = [
    { icon: 'fas fa-phone', iconColor: '#22c55e', title: 'Call with ABC Corp', subtitle: 'Discussed proposal', timestamp: '10:30 AM' },
    { icon: 'fas fa-envelope', iconColor: '#3b82f6', title: 'Email with XYZ Ltd', subtitle: 'Catalog sent', timestamp: '02:00 PM' },
    { icon: 'fas fa-handshake', iconColor: '#a855f7', title: 'Meeting with Global Industries', subtitle: 'Product demo', timestamp: '11:00 AM' },
  ]

  const topCustomers = [
    { rank: 1, name: 'Global Industries', deals: '2 deals', value: '₱1,200,000', total: '₱1,200,000' },
    { rank: 2, name: 'ABC Corp', deals: '1 deals', value: '₱750,000', total: '₱750,000' },
    { rank: 3, name: 'XYZ Ltd', deals: '1 deals', value: '₱250,000', total: '₱250,000' },
  ]

  const linkOptions = [
    '--None--',
    'ABC Corp (Deal)',
    'XYZ Ltd (Lead)',
    'Global Industries (Deal)',
    'TechStart Inc (Lead)',
    'FinServe (Deal)',
    'RetailPlus (Customer)'
  ]

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <p className="text-muted">Welcome back, John! Here's your performance overview.</p>

      <SummaryCards cards={summaryCards} />

      <div className="dashboard-grid-2-1">
        <TimeTracker />
        <QuickActions 
          onAddLead={() => setShowAddLeadModal(true)} 
          onLogInteraction={() => setShowLogInteractionModal(true)}
          onRequestLeave={() => setShowLeaveModal(true)}
          onNewTask={() => setShowTaskModal(true)}
        />
      </div>

      <div className="dashboard-grid-3">
        <DashboardListCard 
          title="Today's Schedule" 
          icon="fas fa-calendar-check" 
          iconColor="#3b82f6"
          items={scheduleItems} 
          onItemAction={handleScheduleAction}
        />
        <DashboardListCard 
          title="Recent Leave Request" 
          icon="fas fa-umbrella-beach" 
          iconColor="#3b82f6"
          items={leaveRequests}
          type="leave"
          onFooterAction={() => setShowLeaveModal(true)}
        />
        <DashboardListCard 
          title="Recent Activities" 
          icon="fas fa-history" 
          iconColor="#3b82f6"
          items={recentActivities} 
        />
      </div>

      <div className="dashboard-grid-3">
        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <i className="fas fa-trophy" style={{ color: '#F59E0B' }}></i>
              <span>Top Customers by Value</span>
            </div>
          </div>
          {topCustomers.map((customer) => (
            <div key={customer.rank} className="customer-item">
              <div className="rank-circle">{customer.rank}</div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', marginBottom: '2px' }}>{customer.name}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {customer.deals} · {customer.value}
                </p>
              </div>
              <div style={{ color: '#22C55E', fontWeight: '600' }}>{customer.total}</div>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <i className="fas fa-chart-area" style={{ color: '#3b82f6' }}></i>
              <span>Attendance Trend (This Week)</span>
            </div>
          </div>
          <div className="chart-container">
            {[10, 8, 9, 7, 9, 2].map((val, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ 
                  width: '8px', 
                  height: `${val * 10}px`, 
                  background: 'var(--accent-blue)', 
                  borderRadius: '4px',
                  boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
                }}></div>
                <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][i]}
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '20px', display: 'flex', gap: '16px', fontSize: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '8px', background: 'var(--accent-blue)', borderRadius: '2px' }}></div>
              <span>Hours Worked</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{ width: '8px', height: '2px', borderBottom: '1px dashed var(--text-secondary)' }}></div>
              <span>Expected Hours</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">
              <i className="fas fa-filter" style={{ color: '#3b82f6' }}></i>
              <span>Deal Pipeline</span>
            </div>
          </div>
          <div className="pipeline-item">
            <div className="pipeline-header">
              <span>Proposal Stage</span>
              <span style={{ color: 'var(--accent-blue)' }}>2 deals · ₱650,000</span>
            </div>
            <div className="pipeline-bar"><div className="pipeline-fill" style={{ width: '70%', background: '#22C55E' }}></div></div>
          </div>
          <div className="pipeline-item">
            <div className="pipeline-header">
              <span>Negotiation Stage</span>
              <span style={{ color: 'var(--accent-blue)' }}>1 deal · ₱250,000</span>
            </div>
            <div className="pipeline-bar"><div className="pipeline-fill" style={{ width: '40%', background: '#3B82F6' }}></div></div>
          </div>
          <div className="pipeline-item">
            <div className="pipeline-header">
              <span>Closed Won</span>
              <span style={{ color: 'var(--accent-blue)' }}>2 deals · ₱750,000</span>
            </div>
            <div className="pipeline-bar"><div className="pipeline-fill" style={{ width: '85%', background: '#22C55E' }}></div></div>
          </div>
          <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
            <div className="flex-between" style={{ fontSize: '0.875rem', marginBottom: '4px' }}>
              <span>Total Pipeline:</span>
              <span style={{ color: '#22C55E', fontWeight: '600' }}>₱1,650,000</span>
            </div>
            <div className="flex-between" style={{ fontSize: '0.875rem' }}>
              <span>Expected Commission:</span>
              <span style={{ color: 'var(--accent-blue)', fontWeight: '600' }}>₱165,000</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex-between">
          <h3 style={{ fontSize: '1.1rem' }}>Monthly Performance</h3>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Target: ₱570,000</span>
        </div>
        <div className="progress-container">
          <div className="flex-between" style={{ marginBottom: '8px' }}>
            <span style={{ color: 'var(--accent-blue)', fontWeight: '700' }}>Progress</span>
            <span style={{ color: 'var(--accent-blue)' }}>85%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill"></div></div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '12px' }}>
            Week 1: ₱125,000 · Week 2: ₱142,000 · Week 3: ₱118,000 · Week 4: ₱100,000
          </p>
        </div>
        <div className="flex-between" style={{ marginTop: '24px' }}>
          <div>
            <span style={{ fontSize: '0.875rem', marginRight: '8px' }}>Achieved:</span>
            <span style={{ color: '#22C55E', fontSize: '1.25rem', fontWeight: '700' }}>₱485,000</span>
            <span style={{ fontSize: '0.875rem', margin: '0 16px' }}>Remaining:</span>
            <span style={{ color: '#F59E0B', fontSize: '1.25rem', fontWeight: '700' }}>₱85,000</span>
          </div>
          <button className="btn btn-primary" onClick={() => setShowReportModal(true)}>View Report</button>
        </div>
      </div>

      {showAddLeadModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <i className="fas fa-plus-circle"></i>
              <h2>Add New Lead</h2>
              <button 
                onClick={() => setShowAddLeadModal(false)}
                style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    className="form-control" 
                    placeholder="Enter full name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input 
                    type="text" 
                    name="company"
                    className="form-control" 
                    placeholder="Enter company name"
                    value={formData.company}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-control" 
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="text" 
                    name="phone"
                    className="form-control" 
                    placeholder="Enter phone number"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <label>Source</label>
                  <select 
                    name="source"
                    className="form-control"
                    value={formData.source}
                    onChange={handleInputChange}
                  >
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Conference">Conference</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Walk-in">Walk-in</option>
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowAddLeadModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLogInteractionModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <i className="fas fa-phone-alt" style={{ color: 'var(--accent-green)', background: 'rgba(34, 197, 94, 0.1)' }}></i>
              <h2>Log Interaction</h2>
              <button 
                onClick={() => setShowLogInteractionModal(false)}
                style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleInteractionSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Client / Lead Name</label>
                  <input 
                    type="text" 
                    name="clientName"
                    className="form-control" 
                    placeholder="Enter client or lead name"
                    value={interactionData.clientName}
                    onChange={handleInteractionChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Interaction Type</label>
                  <select 
                    name="type"
                    className="form-control"
                    value={interactionData.type}
                    onChange={handleInteractionChange}
                  >
                    <option value="Call">Call</option>
                    <option value="Email">Email</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Message">Message</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input 
                    type="date" 
                    name="date"
                    className="form-control" 
                    value={interactionData.date}
                    onChange={handleInteractionChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Interaction Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="4"
                    placeholder="Briefly describe the interaction..."
                    value={interactionData.notes}
                    onChange={handleInteractionChange}
                    style={{ resize: 'none' }}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowLogInteractionModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ background: 'var(--accent-green)' }}>Log Interaction</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showLeaveModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <i className="fas fa-calendar-week" style={{ color: 'var(--accent-orange)', background: 'rgba(245, 158, 11, 0.1)' }}></i>
              <h2>Request Leave</h2>
              <button 
                onClick={() => setShowLeaveModal(false)}
                style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleLeaveSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Leave Type</label>
                  <select 
                    name="type"
                    className="form-control"
                    value={leaveData.type}
                    onChange={handleLeaveChange}
                  >
                    <option value="Annual Leave">Annual Leave</option>
                    <option value="Sick Leave">Sick Leave</option>
                    <option value="Maternity/Paternity">Maternity/Paternity</option>
                    <option value="Unpaid Leave">Unpaid Leave</option>
                  </select>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div className="form-group">
                    <label>Start Date</label>
                    <input 
                      type="date" 
                      name="startDate"
                      className="form-control" 
                      value={leaveData.startDate}
                      onChange={handleLeaveChange}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>End Date</label>
                    <input 
                      type="date" 
                      name="endDate"
                      className="form-control" 
                      value={leaveData.endDate}
                      onChange={handleLeaveChange}
                      required 
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Reason</label>
                  <textarea 
                    name="reason"
                    className="form-control" 
                    rows="4"
                    placeholder="Provide a reason for your leave request..."
                    value={leaveData.reason}
                    onChange={handleLeaveChange}
                    style={{ resize: 'none' }}
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowLeaveModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ background: 'var(--accent-orange)' }}>Submit Request</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showTaskModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <i className="fas fa-tasks" style={{ color: '#f97316', background: 'rgba(249, 115, 22, 0.1)' }}></i>
              <h2>New Task</h2>
              <button 
                onClick={() => setShowTaskModal(false)}
                style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <form onSubmit={handleTaskSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Task Title</label>
                  <input 
                    type="text" 
                    name="title"
                    className="form-control" 
                    placeholder="e.g., Call client"
                    value={taskData.title}
                    onChange={handleTaskChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Description (optional)</label>
                  <textarea 
                    name="description"
                    className="form-control" 
                    rows="3"
                    placeholder="Describe the task..."
                    value={taskData.description}
                    onChange={handleTaskChange}
                    style={{ resize: 'none' }}
                  ></textarea>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input 
                    type="date" 
                    name="dueDate"
                    className="form-control" 
                    value={taskData.dueDate}
                    onChange={handleTaskChange}
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Priority</label>
                  <select 
                    name="priority"
                    className="form-control"
                    value={taskData.priority}
                    onChange={handleTaskChange}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Link To (Lead / Deal / Customer)</label>
                  <select 
                    name="linkTo"
                    className="form-control"
                    value={taskData.linkTo}
                    onChange={handleTaskChange}
                  >
                    {linkOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline" onClick={() => setShowTaskModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ background: '#f97316' }}>Create Task</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showReportModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <i className="fas fa-chart-line" style={{ color: 'var(--accent-blue)', background: 'rgba(59, 130, 246, 0.1)' }}></i>
              <h2>Monthly Performance Report</h2>
              <button 
                onClick={() => setShowReportModal(false)}
                style={{ marginLeft: 'auto', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ marginBottom: '12px', fontSize: '1rem' }}>Executive Summary</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                  Your performance this month has been exceptional, reaching 85% of your target with one week remaining. 
                  Lead conversion rate is up by 12% compared to last month.
                </p>
              </div>
              
              <div className="dashboard-grid-3" style={{ gap: '12px', marginBottom: '24px' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Deals Closed</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#22C55E' }}>12</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Avg. Deal Size</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--accent-blue)' }}>₱40.4k</div>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Win Rate</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#F59E0B' }}>64%</div>
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ marginBottom: '12px', fontSize: '1rem' }}>Weekly Breakdown</h4>
                <table style={{ width: '100%', fontSize: '0.875rem', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border-color)' }}>
                      <th style={{ padding: '8px 0', color: 'var(--text-secondary)' }}>Week</th>
                      <th style={{ padding: '8px 0', color: 'var(--text-secondary)' }}>Revenue</th>
                      <th style={{ padding: '8px 0', color: 'var(--text-secondary)', textAlign: 'right' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 0' }}>Week 1</td>
                      <td style={{ padding: '12px 0' }}>₱125,000</td>
                      <td style={{ padding: '12px 0', textAlign: 'right', color: '#22C55E' }}>Above Avg</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 0' }}>Week 2</td>
                      <td style={{ padding: '12px 0' }}>₱142,000</td>
                      <td style={{ padding: '12px 0', textAlign: 'right', color: '#22C55E' }}>Excellent</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '12px 0' }}>Week 3</td>
                      <td style={{ padding: '12px 0' }}>₱118,000</td>
                      <td style={{ padding: '12px 0', textAlign: 'right', color: '#F59E0B' }}>On Track</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowReportModal(false)}>Close</button>
              <button className="btn btn-primary" onClick={() => window.print()}>
                <i className="fas fa-download" style={{ marginRight: '8px' }}></i> Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard