import { useState } from 'react'

const Deals = () => {
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedDeal, setSelectedDeal] = useState(null)
  const [kanbanStages, setKanbanStages] = useState([
    { 
      id: 'proposal', 
      title: 'Proposal', 
      icon: 'fas fa-file-invoice', 
      color: '#3B82F6', 
      count: 2, 
      total: '₱50,000',
      deals: [
        { id: 1, company: 'XYZ Ltd', amount: '₱15,000', date: '2026-02-10', progress: 50, stage: 'Proposal' },
        { id: 2, company: 'TechStart Inc', amount: '₱35,000', date: '2026-02-20', progress: 60, stage: 'Proposal' },
      ]
    },
    { 
      id: 'negotiation', 
      title: 'Negotiation', 
      icon: 'fas fa-handshake', 
      color: '#F59E0B', 
      count: 2, 
      total: '₱53,000',
      deals: [
        { id: 3, company: 'ABC Corp', amount: '₱25,000', date: '2026-02-15', progress: 70, stage: 'Negotiation' },
        { id: 4, company: 'FinServe', amount: '₱28,000', date: '2026-02-05', progress: 80, stage: 'Negotiation' },
      ]
    },
    { 
      id: 'closed-won', 
      title: 'Closed Won', 
      icon: 'fas fa-check-circle', 
      color: '#22C55E', 
      count: 1, 
      total: '₱50,000',
      deals: [
        { id: 5, company: 'Global Industries', amount: '₱50,000', date: '2026-01-30', progress: 100, stage: 'Won' },
      ]
    },
    { 
      id: 'closed-lost', 
      title: 'Closed Lost', 
      icon: 'fas fa-times-circle', 
      color: '#EF4444', 
      count: 1, 
      total: '₱8,000',
      deals: [
        { id: 6, company: 'RetailPlus', amount: '₱8,000', date: '2026-01-20', progress: 0, stage: 'Lost' },
      ]
    }
  ])
  const [formData, setFormData] = useState({
    customer: '',
    value: '',
    stage: 'Proposal',
    probability: '50',
    expectedClose: '',
    contactEmail: '',
    notes: ''
  })

  const [editFormData, setEditFormData] = useState({
    customer: '',
    value: '',
    stage: 'Proposal',
    probability: '50',
    expectedClose: '',
    contactEmail: '',
    notes: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleEditInputChange = (e) => {
    const { name, value } = e.target
    setEditFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleEditClick = (deal) => {
    setEditFormData({
      customer: deal.company,
      value: deal.amount.replace('₱', '').replace(',', ''),
      stage: deal.stage,
      probability: deal.progress.toString(),
      expectedClose: deal.date,
      contactEmail: 'jane@xyxltd.com', // Mock data as per image
      notes: 'Proposal Sent' // Mock data as per image
    })
    setShowEditModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('New Deal:', formData)
    setShowModal(false)
  }

  const handleEditSubmit = (e) => {
    e.preventDefault()
    console.log('Update Deal:', editFormData)
    setShowEditModal(false)
  }

  const handleDeleteClick = (deal) => {
    setSelectedDeal(deal)
    setShowDeleteModal(true)
  }

  const handleDeleteConfirm = () => {
    console.log('Deleting deal:', selectedDeal.id)
    setShowDeleteModal(false)
    setSelectedDeal(null)
  }

  const handleDragStart = (e, deal, sourceStageId) => {
    e.dataTransfer.setData('dealId', deal.id)
    e.dataTransfer.setData('sourceStageId', sourceStageId)
  }

  const handleDragOver = (e) => {
    e.preventDefault()
  }

  const handleDrop = (e, targetStageId) => {
    e.preventDefault()
    const dealId = parseInt(e.dataTransfer.getData('dealId'))
    const sourceStageId = e.dataTransfer.getData('sourceStageId')

    if (sourceStageId === targetStageId) return

    setKanbanStages(prevStages => {
      const sourceStage = prevStages.find(s => s.id === sourceStageId)
      const targetStage = prevStages.find(s => s.id === targetStageId)
      const dealToMove = sourceStage.deals.find(d => d.id === dealId)

      // Remove from source
      const updatedSourceDeals = sourceStage.deals.filter(d => d.id !== dealId)
      
      // Add to target
      const updatedTargetDeals = [...targetStage.deals, { ...dealToMove, stage: targetStage.title }]

      return prevStages.map(stage => {
        if (stage.id === sourceStageId) {
          return { 
            ...stage, 
            deals: updatedSourceDeals, 
            count: updatedSourceDeals.length,
            total: calculateTotal(updatedSourceDeals)
          }
        }
        if (stage.id === targetStageId) {
          return { 
            ...stage, 
            deals: updatedTargetDeals, 
            count: updatedTargetDeals.length,
            total: calculateTotal(updatedTargetDeals)
          }
        }
        return stage
      })
    })
  }

  const handleAddNewDealToStage = (stageTitle) => {
    setFormData({
      customer: '',
      value: '',
      stage: stageTitle,
      probability: '50',
      expectedClose: '',
      contactEmail: '',
      notes: ''
    })
    setShowModal(true)
  }

  const calculateTotal = (deals) => {
    const total = deals.reduce((acc, deal) => {
      const amount = parseInt(deal.amount.replace('₱', '').replace(',', ''))
      return acc + amount
    }, 0)
    return `₱${total.toLocaleString()}`
  }

  return (
    <div className="deals-page">
      <div className="flex-between mb-4" style={{ marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Deals</h1>
          <p className="text-muted" style={{ margin: 0 }}>Manage your personal sales pipeline</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-ghost">
            <i className="fas fa-file-csv"></i> Export CSV
          </button>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            <i className="fas fa-plus"></i> New Deal
          </button>
        </div>
      </div>

      <div className="dashboard-grid-3" style={{ marginBottom: '32px' }}>
        <div className="card summary-card" style={{ position: 'relative' }}>
          <div className="summary-info">
            <div className="summary-subtitle" style={{ fontSize: '0.875rem', marginBottom: '16px' }}>Pipeline Value</div>
            <div className="summary-value" style={{ fontSize: '2.5rem', fontWeight: '700' }}>₱103,000</div>
          </div>
          <i className="fas fa-chart-line" style={{ position: 'absolute', top: '24px', right: '24px', color: '#3B82F6', fontSize: '1.5rem' }}></i>
        </div>
        <div className="card summary-card" style={{ position: 'relative' }}>
          <div className="summary-info">
            <div className="summary-subtitle" style={{ fontSize: '0.875rem', marginBottom: '16px' }}>Active Deals</div>
            <div className="summary-value" style={{ fontSize: '2.5rem', fontWeight: '700' }}>4</div>
          </div>
          <i className="fas fa-handshake" style={{ position: 'absolute', top: '24px', right: '24px', color: '#22C55E', fontSize: '1.5rem' }}></i>
        </div>
        <div className="card summary-card" style={{ position: 'relative' }}>
          <div className="summary-info">
            <div className="summary-subtitle" style={{ fontSize: '0.875rem', marginBottom: '16px' }}>Expected Commission (10%)</div>
            <div className="summary-value" style={{ fontSize: '2.5rem', fontWeight: '700', color: '#22C55E' }}>₱10,300</div>
          </div>
          <i className="fas fa-coins" style={{ position: 'absolute', top: '24px', right: '24px', color: '#F59E0B', fontSize: '1.5rem' }}></i>
        </div>
      </div>

      <div className="flex-between mb-4" style={{ alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ display: 'flex', gap: '16px', flex: 1 }}>
          <div style={{ position: 'relative', width: '300px' }}>
            <i className="fas fa-search" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}></i>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search by customer..." 
              style={{ paddingLeft: '36px', borderRadius: '40px' }}
            />
          </div>
          <div style={{ position: 'relative' }}>
            <select className="form-control" style={{ width: '200px', borderRadius: '40px', appearance: 'none', paddingRight: '40px' }}>
              <option>All Stages</option>
              <option>Proposal</option>
              <option>Negotiation</option>
              <option>Closed Won</option>
              <option>Closed Lost</option>
            </select>
            <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }}></i>
          </div>
        </div>
        <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          <i className="fas fa-info-circle"></i> Drag & drop cards to change stage
        </div>
      </div>

      <div className="kanban-board" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {kanbanStages.map(stage => (
          <div 
            key={stage.id} 
            className="kanban-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, stage.id)}
          >
            <div className="kanban-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', fontSize: '0.75rem', fontWeight: '600' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className={stage.icon} style={{ color: stage.color }}></i>
                <span style={{ color: 'white' }}>{stage.title.toUpperCase()}</span>
                <span style={{ color: 'var(--text-secondary)' }}>({stage.count})</span>
              </div>
              <span style={{ color: 'var(--text-secondary)' }}>{stage.total}</span>
            </div>
            
            <div className="kanban-cards-list" style={{ display: 'flex', flexDirection: 'column', gap: '12px', minHeight: '100px' }}>
              {stage.deals.map(deal => (
                <div 
                  key={deal.id} 
                  className="card p-4" 
                  style={{ background: 'var(--card-dark)', border: '1px solid var(--border-dark)', padding: '16px', cursor: 'grab' }}
                  draggable={true}
                  onDragStart={(e) => handleDragStart(e, deal, stage.id)}
                >
                  <div className="flex-between mb-2">
                    <span style={{ fontSize: '0.875rem', fontWeight: '600', color: 'white' }}>{deal.company}</span>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button 
                        onClick={() => handleEditClick(deal)}
                        style={{ background: 'transparent', border: 'none', color: '#3B82F6', cursor: 'pointer', padding: 0 }}
                      >
                        <i className="fas fa-edit" style={{ fontSize: '0.75rem' }}></i>
                      </button>
                      <button 
                        style={{ background: 'transparent', border: 'none', color: '#EF4444', cursor: 'pointer', padding: 0 }}
                        onClick={() => handleDeleteClick(deal)}
                      >
                        <i className="fas fa-trash-alt" style={{ fontSize: '0.75rem' }}></i>
                      </button>
                    </div>
                  </div>
                  <div className="flex-between mb-2">
                    <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#22C55E' }}>{deal.amount}</span>
                    <span className="badge" style={{ fontSize: '0.6rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', border: 'none' }}>{deal.stage}</span>
                  </div>
                  <div className="flex-between mb-1" style={{ fontSize: '0.65rem', color: 'var(--text-secondary)' }}>
                    <span><i className="fas fa-calendar-alt"></i> {deal.date}</span>
                    <span><i className="fas fa-chart-line"></i> {deal.progress}%</span>
                  </div>
                  <div className="progress-bar" style={{ height: '4px', background: '#111827', borderRadius: '2px', marginBottom: '0' }}>
                    <div className="progress-fill" style={{ width: `${deal.progress}%`, background: deal.progress === 100 ? '#22C55E' : (deal.progress === 0 ? '#EF4444' : '#3B82F6') }}></div>
                  </div>
                </div>
              ))}
              <button 
                onClick={() => handleAddNewDealToStage(stage.title)}
                style={{ width: '100%', padding: '12px', border: '1px dashed var(--border-dark)', background: 'transparent', color: 'var(--text-secondary)', fontSize: '0.75rem', borderRadius: '8px', cursor: 'pointer', marginTop: '8px' }}
              >
                + Add Deal to {stage.icon.includes('invoice') ? 'Proposal' : (stage.icon.includes('handshake') ? 'Negotiation' : (stage.icon.includes('check') ? 'Closed Won' : 'Closed Lost'))}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ background: 'var(--card-dark)', border: '1px solid var(--border-dark)', borderRadius: '12px', padding: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <i className="fas fa-exchange-alt" style={{ color: 'var(--accent-blue)' }}></i>
          <span style={{ fontWeight: '600', color: 'white', fontSize: '1.1rem' }}>Convert Lead to Deal</span>
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '20px' }}>Select a lead from your list</p>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <select className="form-control" style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px', appearance: 'none', color: 'var(--text-secondary)' }}>
              <option>-- Select a lead --</option>
              <option>NewTech Solutions</option>
              <option>BlueSky Corp</option>
              <option>Innovate Ltd</option>
            </select>
            <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }}></i>
          </div>
          <button className="btn btn-success" style={{ padding: '12px 32px' }}>Convert to Deal</button>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '600px', background: '#1F2937', borderRadius: '16px', border: '1px solid #374151' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>New Deal</h2>
              <button 
                onClick={() => setShowModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Customer</label>
                  <input 
                    type="text" 
                    name="customer"
                    className="form-control" 
                    placeholder="Full Name"
                    value={formData.customer}
                    onChange={handleInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Value (₱)</label>
                  <input 
                    type="text" 
                    name="value"
                    className="form-control" 
                    placeholder="Company Name"
                    value={formData.value}
                    onChange={handleInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Stage</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="stage"
                      className="form-control" 
                      value={formData.stage}
                      onChange={handleInputChange}
                      style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="Proposal">Proposal</option>
                      <option value="Negotiation">Negotiation</option>
                      <option value="Closed Won">Closed Won</option>
                      <option value="Closed Lost">Closed Lost</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Probability (%)</label>
                  <input 
                    type="text" 
                    name="probability"
                    className="form-control" 
                    placeholder="50"
                    value={formData.probability}
                    onChange={handleInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Expected Close</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="date" 
                      name="expectedClose"
                      className="form-control" 
                      value={formData.expectedClose}
                      onChange={handleInputChange}
                      style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Contact Email</label>
                  <input 
                    type="email" 
                    name="contactEmail"
                    className="form-control" 
                    placeholder=""
                    value={formData.contactEmail}
                    onChange={handleInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="3"
                    value={formData.notes}
                    onChange={handleInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn" 
                  onClick={() => setShowModal(false)}
                  style={{ background: 'transparent', border: '1px solid #374151', color: 'white', padding: '10px 32px', borderRadius: '8px' }}
                >
                  Close
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ background: '#3b82f6', color: 'white', padding: '10px 32px', borderRadius: '8px', fontWeight: '600' }}
                >
                  Add Deal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showEditModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '600px', background: '#1F2937', borderRadius: '16px', border: '1px solid #374151' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>Edit Deal</h2>
              <button 
                onClick={() => setShowEditModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit}>
              <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Customer</label>
                  <input 
                    type="text" 
                    name="customer"
                    className="form-control" 
                    value={editFormData.customer}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Value (₱)</label>
                  <input 
                    type="text" 
                    name="value"
                    className="form-control" 
                    value={editFormData.value}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Stage</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="stage"
                      className="form-control" 
                      value={editFormData.stage}
                      onChange={handleEditInputChange}
                      style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="Proposal">Proposal</option>
                      <option value="Negotiation">Negotiation</option>
                      <option value="Closed Won">Closed Won</option>
                      <option value="Closed Lost">Closed Lost</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Probability (%)</label>
                  <input 
                    type="text" 
                    name="probability"
                    className="form-control" 
                    value={editFormData.probability}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Expected Close</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type="date" 
                      name="expectedClose"
                      className="form-control" 
                      value={editFormData.expectedClose}
                      onChange={handleEditInputChange}
                      style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: 'white' }}
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Contact Email</label>
                  <input 
                    type="email" 
                    name="contactEmail"
                    className="form-control" 
                    value={editFormData.contactEmail}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="3"
                    value={editFormData.notes}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn" 
                  onClick={() => setShowEditModal(false)}
                  style={{ background: 'transparent', border: '1px solid #374151', color: 'white', padding: '10px 32px', borderRadius: '8px' }}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ background: '#3b82f6', color: 'white', padding: '10px 32px', borderRadius: '8px', fontWeight: '600' }}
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
          <div className="modal-container" style={{ maxWidth: '450px', background: '#1F2937', borderRadius: '16px', border: '1px solid #374151', padding: '32px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '20px', color: 'white' }}>Delete Deal</h2>
            <p style={{ color: '#9CA3AF', marginBottom: '32px', lineHeight: '1.5' }}>
              Are you sure you want to delete the deal "{selectedDeal?.company}"? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setShowDeleteModal(false)}
                style={{ 
                  background: 'transparent', 
                  border: '1px solid #374151', 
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

export default Deals