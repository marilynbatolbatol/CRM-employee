import { useState } from 'react'
import SummaryCards from '../components/SummaryCards'

const Tasks = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All Statuses')
  const [activeTab, setActiveTab] = useState('All Tasks')
  const [showAddModal, setShowAddModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [taskToDelete, setTaskToDelete] = useState(null)
  const [taskToEdit, setTaskToEdit] = useState(null)
  const [showLinkDropdown, setShowLinkDropdown] = useState(false)
  const [tasks, setTasks] = useState([
    { title: 'Call client for feedback', badge: 'Today', linkedTo: 'ABC Corp', dueDate: '2026-04-27', priority: 'High', status: 'Pending' },
    { title: 'Send proposal to ABC Corp', badge: 'Overdue', linkedTo: 'ABC Corp', dueDate: '2026-04-25', priority: 'High', status: 'Pending' },
    { title: 'Prepare Q1 sales report', badge: null, linkedTo: '-', dueDate: '2026-05-05', priority: 'Medium', status: 'Pending' },
    { title: 'Send catalog to XYZ Ltd', badge: null, linkedTo: 'XYZ Ltd Lead', dueDate: '2026-04-28', priority: 'High', status: 'Completed' },
    { title: 'Update deal pipeline', badge: null, linkedTo: 'ABC Corp', dueDate: '2026-05-01', priority: 'Low', status: 'Pending' },
  ])
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'High',
    linkTo: '--None--'
  })

  const linkOptions = [
    '--None--',
    'ABC Corp (Deal)',
    'XYZ Ltd (Lead)',
    'Global Industries (Deal)',
    'TechStart Inc (Lead)',
    'FinServe (Deal)',
    'RetailPlus (Customer)'
  ]

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('New Task:', formData)
    setShowAddModal(false)
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'High',
      linkTo: '--None--'
    })
  }

  const handleEditClick = (task) => {
    setTaskToEdit(task)
    setFormData({
      title: task.title,
      description: task.description || '',
      dueDate: task.dueDate,
      priority: task.priority,
      linkTo: task.linkedTo
    })
    setShowEditModal(true)
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    console.log('Updated Task:', formData)
    setShowEditModal(false)
    setTaskToEdit(null)
    setFormData({
      title: '',
      description: '',
      dueDate: '',
      priority: 'High',
      linkTo: '--None--'
    })
  }

  const handleStatusToggle = (taskToToggle) => {
    setTasks(prev => prev.map(task => 
      task.title === taskToToggle.title ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' } : task
    ))
  }

  const handleDeleteClick = (task) => {
    setTaskToDelete(task)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = () => {
    console.log('Deleting task:', taskToDelete)
    setShowDeleteModal(false)
    setTaskToDelete(null)
  }

  const summaryCards = [
    { title: 'Pending Tasks', value: tasks.filter(t => t.status === 'Pending').length, icon: 'fas fa-hourglass-half', iconBg: 'rgba(249, 115, 22, 0.1)', iconColor: '#f97316' },
    { title: 'Due Today', value: tasks.filter(t => t.badge === 'Today').length, icon: 'fas fa-calendar-day', iconBg: 'rgba(59, 130, 246, 0.1)', iconColor: '#3b82f6' },
    { title: 'Overdue', value: tasks.filter(t => t.badge === 'Overdue').length, icon: 'fas fa-exclamation-triangle', iconBg: 'rgba(239, 68, 68, 0.1)', iconColor: '#ef4444' },
    { title: 'Completed Tasks', value: tasks.filter(t => t.status === 'Completed').length, icon: 'fas fa-check-circle', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22c55e' },
  ]

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'High': return { background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid #ef4444' };
      case 'Medium': return { background: 'rgba(249, 115, 22, 0.1)', color: '#fb923c', border: '1px solid #f97316' };
      case 'Low': return { background: 'rgba(34, 197, 94, 0.1)', color: '#4ade80', border: '1px solid #22c55e' };
      default: return {};
    }
  }

  const getStatusStyle = (status) => {
    if (status === 'Completed') {
      return { background: 'rgba(34, 197, 94, 0.2)', color: '#4ade80', border: '1px solid #22c55e' };
    }
    return { background: 'rgba(249, 115, 22, 0.1)', color: '#fb923c', border: '1px solid #f97316' };
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         task.linkedTo.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === 'All Statuses' || task.status === filterStatus
    
    let matchesTab = true
    if (activeTab === 'Due Today') matchesTab = task.badge === 'Today'
    if (activeTab === 'Overdue') matchesTab = task.badge === 'Overdue'
    
    return matchesSearch && matchesStatus && matchesTab
  })

  return (
    <div className="tasks-page">
      <div className="flex-between mb-4" style={{ marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>My Tasks</h1>
          <p className="text-muted" style={{ margin: 0 }}>Manage your to-do list and follow-ups</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <i className="fas fa-plus"></i> Add Task
        </button>
      </div>

      <SummaryCards cards={summaryCards} />

      <div className="filter-section mt-4" style={{ marginBottom: '24px' }}>
        <div className="filter-grid" style={{ gridTemplateColumns: '2fr 1fr auto', alignItems: 'flex-end' }}>
          <div className="filter-group">
            <label>Search</label>
            <div style={{ position: 'relative' }}>
              <i className="fas fa-search" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}></i>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Search Tasks..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '44px', borderRadius: '40px' }}
              />
            </div>
          </div>
          <div className="filter-group">
            <label>Status</label>
            <div style={{ position: 'relative' }}>
              <select 
                className="form-control" 
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                style={{ borderRadius: '40px', appearance: 'none', paddingRight: '40px' }}
              >
                <option value="All Statuses">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }}></i>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
        {['All Tasks', 'Due Today', 'Overdue'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-outline'}`}
            style={{ borderRadius: '40px', fontSize: '0.85rem', padding: '8px 24px' }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="card p-0" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Task Title</th>
              <th>Linked To</th>
              <th>Due Date</th>
              <th className="text-center">Priority</th>
              <th className="text-center">Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {task.title}
                    {task.badge && (
                      <span style={{ 
                        fontSize: '0.65rem', 
                        padding: '2px 8px', 
                        borderRadius: '10px', 
                        background: task.badge === 'Today' ? 'rgba(59, 130, 246, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                        color: task.badge === 'Today' ? '#60a5fa' : '#f87171'
                      }}>
                        {task.badge}
                      </span>
                    )}
                  </div>
                </td>
                <td>{task.linkedTo}</td>
                <td>{task.dueDate}</td>
                <td className="text-center">
                  <span className="badge" style={{ ...getPriorityStyle(task.priority), width: '80px', display: 'inline-block' }}>
                    {task.priority}
                  </span>
                </td>
                <td className="text-center">
                  <span className="badge" style={{ ...getStatusStyle(task.status), width: '100px', display: 'inline-block' }}>
                    {task.status}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <button 
                      className="btn btn-sm" 
                      style={{ color: task.status === 'Completed' ? '#3b82f6' : '#22c55e', padding: 0, background: 'transparent', border: 'none' }}
                      onClick={() => handleStatusToggle(task)}
                    >
                      <i className={task.status === 'Completed' ? "fas fa-undo" : "fas fa-check-circle"} style={{ fontSize: '1rem' }}></i>
                    </button>
                    <button 
                      className="btn btn-sm" 
                      style={{ color: '#3b82f6', padding: 0, background: 'transparent', border: 'none' }}
                      onClick={() => handleEditClick(task)}
                    >
                      <i className="fas fa-edit" style={{ fontSize: '1rem' }}></i>
                    </button>
                    <button 
                      className="btn btn-sm" 
                      style={{ color: '#ef4444', padding: 0, background: 'transparent', border: 'none' }}
                      onClick={() => handleDeleteClick(task)}
                    >
                      <i className="fas fa-trash" style={{ fontSize: '1rem' }}></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', background: '#1a1f2e', borderRadius: '16px', border: '1px solid #334155', padding: '32px' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 24px 0' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Add Task</h2>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ padding: 0 }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Task Title</label>
                  <input 
                    type="text" 
                    name="title"
                    className="form-control" 
                    placeholder="e.g., Call client"
                    value={formData.title}
                    onChange={handleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Description (optional)</label>
                  <textarea 
                    name="description"
                    className="form-control" 
                    rows="3"
                    value={formData.description}
                    onChange={handleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Due Date</label>
                  <div className="date-input-wrapper">
                    <input 
                      type="date" 
                      name="dueDate"
                      className="form-control date-input" 
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                    <i className="fas fa-calendar"></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Priority</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="priority"
                      className="form-control" 
                      value={formData.priority}
                      onChange={handleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '24px', position: 'relative' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Link To (Lead / Deal / Customer)</label>
                  <div 
                    onClick={() => setShowLinkDropdown(!showLinkDropdown)}
                    style={{ 
                      background: '#0f172a', 
                      border: '1px solid #334155', 
                      borderRadius: '8px', 
                      padding: '12px 16px', 
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: 'white'
                    }}
                  >
                    <span>{formData.linkTo}</span>
                    <i className="fas fa-chevron-down" style={{ color: '#94a3b8' }}></i>
                  </div>
                  
                  {showLinkDropdown && (
                    <div style={{ 
                      position: 'absolute', 
                      top: '100%', 
                      left: 0, 
                      right: 0, 
                      background: '#1a1f2e', 
                      border: '1px solid #334155', 
                      borderRadius: '8px', 
                      marginTop: '4px',
                      zIndex: 1000,
                      maxHeight: '200px',
                      overflowY: 'auto',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                    }}>
                      {linkOptions.map((option) => (
                        <div 
                          key={option}
                          onClick={() => {
                            setFormData(prev => ({ ...prev, linkTo: option }))
                            setShowLinkDropdown(false)
                          }}
                          style={{ 
                            padding: '12px 16px', 
                            cursor: 'pointer',
                            color: 'white',
                            background: formData.linkTo === option ? '#3b82f6' : 'transparent',
                            fontSize: '0.9rem'
                          }}
                          onMouseEnter={(e) => {
                            if (formData.linkTo !== option) e.target.style.background = '#1e293b'
                          }}
                          onMouseLeave={(e) => {
                            if (formData.linkTo !== option) e.target.style.background = 'transparent'
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: '8px 0 0 0', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn btn-outline" 
                  onClick={() => setShowAddModal(false)}
                  style={{ borderRadius: '8px', padding: '10px 24px', border: '1px solid #334155', color: 'white', background: 'transparent' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ borderRadius: '8px', padding: '10px 24px', background: '#3b82f6', border: 'none' }}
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
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 24px 0' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Edit Task</h2>
            </div>
            
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body" style={{ padding: 0 }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Task Title</label>
                  <input 
                    type="text" 
                    name="title"
                    className="form-control" 
                    placeholder="e.g., Call client"
                    value={formData.title}
                    onChange={handleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Description (optional)</label>
                  <textarea 
                    name="description"
                    className="form-control" 
                    rows="3"
                    value={formData.description}
                    onChange={handleInputChange}
                    style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', resize: 'none', color: 'white' }}
                  ></textarea>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Due Date</label>
                  <div className="date-input-wrapper">
                    <input 
                      type="date" 
                      name="dueDate"
                      className="form-control date-input" 
                      value={formData.dueDate}
                      onChange={handleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                    <i className="fas fa-calendar"></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Priority</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="priority"
                      className="form-control" 
                      value={formData.priority}
                      onChange={handleInputChange}
                      style={{ background: '#0f172a', border: '1px solid #334155', borderRadius: '8px', padding: '12px 16px', appearance: 'none', color: 'white' }}
                    >
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#94a3b8' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '24px', position: 'relative' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Link To (Lead / Deal / Customer)</label>
                  <div 
                    onClick={() => setShowLinkDropdown(!showLinkDropdown)}
                    style={{ 
                      background: '#0f172a', 
                      border: '1px solid #334155', 
                      borderRadius: '8px', 
                      padding: '12px 16px', 
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      color: 'white'
                    }}
                  >
                    <span>{formData.linkTo}</span>
                    <i className="fas fa-chevron-down" style={{ color: '#94a3b8' }}></i>
                  </div>
                  
                  {showLinkDropdown && (
                    <div style={{ 
                      position: 'absolute', 
                      top: '100%', 
                      left: 0, 
                      right: 0, 
                      background: '#1a1f2e', 
                      border: '1px solid #334155', 
                      borderRadius: '8px', 
                      marginTop: '4px',
                      zIndex: 1000,
                      maxHeight: '200px',
                      overflowY: 'auto',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
                    }}>
                      {linkOptions.map((option) => (
                        <div 
                          key={option}
                          onClick={() => {
                            setFormData(prev => ({ ...prev, linkTo: option }))
                            setShowLinkDropdown(false)
                          }}
                          style={{ 
                            padding: '12px 16px', 
                            cursor: 'pointer',
                            color: 'white',
                            background: formData.linkTo === option ? '#3b82f6' : 'transparent',
                            fontSize: '0.9rem'
                          }}
                          onMouseEnter={(e) => {
                            if (formData.linkTo !== option) e.target.style.background = '#1e293b'
                          }}
                          onMouseLeave={(e) => {
                            if (formData.linkTo !== option) e.target.style.background = 'transparent'
                          }}
                        >
                          {option}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: '8px 0 0 0', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn btn-outline" 
                  onClick={() => setShowEditModal(false)}
                  style={{ borderRadius: '8px', padding: '10px 24px', border: '1px solid #334155', color: 'white', background: 'transparent' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  style={{ borderRadius: '8px', padding: '10px 24px', background: '#3b82f6', border: 'none' }}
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
            <div className="modal-header" style={{ borderBottom: 'none', padding: '0 0 20px 0' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0, color: 'white' }}>Delete Task</h2>
            </div>
            <div className="modal-body" style={{ padding: '0 0 32px 0' }}>
              <p style={{ color: 'white', fontSize: '1.1rem', margin: 0, lineHeight: '1.5' }}>
                Delete task "{taskToDelete?.title}"? This cannot be undone.
              </p>
            </div>
            <div className="modal-footer" style={{ borderTop: 'none', padding: 0, display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                className="btn btn-outline" 
                onClick={() => setShowDeleteModal(false)}
                style={{ borderRadius: '8px', padding: '10px 24px', border: '1px solid #334155', color: 'white', background: 'transparent' }}
              >
                Cancel
              </button>
              <button 
                className="btn" 
                onClick={handleDeleteConfirm}
                style={{ borderRadius: '8px', padding: '10px 24px', background: '#ef4444', color: 'white', border: 'none' }}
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

export default Tasks