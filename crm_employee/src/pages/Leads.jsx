import { useState } from 'react'
import SummaryCards from '../components/SummaryCards'

const Leads = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterSource, setFilterSource] = useState('All')
  const [showModal, setShowModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [showProfileModal, setShowProfileModal] = useState(false)
  const [showInteractionModal, setShowInteractionModal] = useState(false)
  const [showDealModal, setShowDealModal] = useState(false)
  const [showConvertModal, setShowConvertModal] = useState(false)
  const [selectedLead, setSelectedLead] = useState(null)
  const [activeTab, setActiveTab] = useState('Basic Info')
  const [formData, setFormData] = useState({
    fullName: '',
    company: '',
    contactNumber: '',
    email: '',
    company2: '',
    source: '',
    website: '',
    notes: ''
  })
  
  const [editFormData, setEditFormData] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    source: '',
    status: '',
    notes: ''
  })
  
  const [interactionData, setInteractionData] = useState({
    type: 'Call',
    date: '2026-04-22',
    notes: ''
  })

  const [dealData, setDealData] = useState({
    name: '',
    value: '0',
    stage: 'Proposal',
    expectedClose: '2026-04-22'
  })

  const [convertData, setConvertData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    address: ''
  })
  
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleEditInputChange = (e) => {
    const { name, value } = e.target
    setEditFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleViewLead = (lead) => {
    setSelectedLead(lead)
    setActiveTab('Basic Info')
    setShowProfileModal(true)
  }

  const handleEditLead = (lead) => {
    setSelectedLead(lead)
    setEditFormData({
      fullName: lead.name,
      contactNumber: lead.phone,
      email: lead.email,
      source: lead.source,
      status: lead.status,
      notes: lead.notes
    })
    setShowEditModal(true)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('New Lead:', formData)
    setShowModal(false)
  }
  const summaryCards = [
    { title: 'Total Leads', value: '8', icon: 'fas fa-users', iconBg: 'rgba(59, 130, 246, 0.1)', iconColor: '#3B82F6' },
    { title: 'New Leads', value: '2', icon: 'fas fa-star', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22C55E' },
    { title: 'Contacted Leads', value: '2', icon: 'fas fa-phone', iconBg: 'rgba(245, 158, 11, 0.1)', iconColor: '#F59E0B' },
    { title: 'Converted Leads', value: '1', icon: 'fas fa-check-circle', iconBg: 'rgba(34, 197, 94, 0.1)', iconColor: '#22C55E' },
  ]

  const leads = [
    { 
      name: 'Michael Chen', 
      company: 'TechStart', 
      phone: '09171234567', 
      email: 'michael@techstart.com', 
      source: 'Website', 
      status: 'New', 
      lastInteraction: '2026-04-18', 
      notes: 'Interested in software', 
      deals: 2, 
      conversionStatus: 'In Progress',
      interactions: [
        { type: 'Call', date: '2026-04-18', description: 'Discussed product features' },
        { type: 'Email', date: '2026-04-15', description: 'Sent brochure' }
      ],
      dealsList: [
        { name: 'Software License', value: '₱25,000', stage: 'Proposal', expectedClose: '2026-05-15' }
      ],
      tasksList: [
        { title: 'Send proposal', dueDate: '2026-04-25', priority: 'High', status: 'Pending' }
      ]
    },
    { 
      name: 'Sarah Lee', 
      company: 'FinServe', 
      phone: '09182223333', 
      email: 'sarah@finserve.com', 
      source: 'Referral', 
      status: 'Contacted', 
      lastInteraction: '2026-04-15', 
      notes: 'Needs consultation', 
      deals: 1, 
      conversionStatus: 'In Progress',
      interactions: [],
      dealsList: [],
      tasksList: []
    },
    { name: 'David Kim', company: 'Global Industries', phone: '09173334444', email: 'david@global.com', source: 'Conference', status: 'Qualified', lastInteraction: '2026-04-20', notes: 'High priority', deals: 0, conversionStatus: 'Interested', interactions: [], dealsList: [], tasksList: [] },
    { name: 'Lisa Wong', company: 'Innovate Inc.', phone: '09174445555', email: 'lisa@innovate.com', source: 'Facebook', status: 'Lost', lastInteraction: '2026-04-10', notes: 'Too expensive', deals: 0, conversionStatus: 'Closed', interactions: [], dealsList: [], tasksList: [] },
    { name: 'Carlos Rodriguez', company: 'Nexus Solutions', phone: '09175556666', email: 'carlos@nexus.com', source: 'Walk-in', status: 'New', lastInteraction: '2026-04-19', notes: 'First time visitor', deals: 0, conversionStatus: 'In Progress', interactions: [], dealsList: [], tasksList: [] },
    { name: 'Maria Santos', company: 'Creative Lab', phone: '09176667777', email: 'maria@creative.com', source: 'Referral', status: 'Contacted', lastInteraction: '2026-04-17', notes: 'Referred by John', deals: 3, conversionStatus: 'Converted', interactions: [], dealsList: [], tasksList: [] },
    { name: 'James Tan', company: 'Smartech', phone: '09177778888', email: 'james@smartech.com', source: 'Website', status: 'Qualified', lastInteraction: '2026-04-21', notes: 'Enterprise solution', deals: 1, conversionStatus: 'Negotiation', interactions: [], dealsList: [], tasksList: [] },
    { name: 'Patricia Cruz', company: 'NextGen', phone: '09178889999', email: 'patricia@nextgen.com', source: 'Conference', status: 'Converted', lastInteraction: '2026-04-22', notes: 'Already a client', deals: 5, conversionStatus: 'Completed', interactions: [], dealsList: [], tasksList: [] },
  ]

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'New': return 'badge-new';
      case 'Contacted': return 'badge-pending';
      case 'Qualified': return 'badge-approved';
      case 'Converted': return 'badge-approved';
      case 'Lost': return 'badge-rejected';
      default: return '';
    }
  }

  const getStatusStyle = (status) => {
    if (status === 'New') {
      return { background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', border: '1px solid #3B82F6' };
    }
    return {};
  }

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || lead.status === filterStatus;
    const matchesSource = filterSource === 'All' || lead.source === filterSource;
    
    return matchesSearch && matchesStatus && matchesSource;
  });

  return (
    <div className="leads-page">
      <div className="mb-4" style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '8px' }}>Leads</h1>
        <p className="text-muted" style={{ margin: 0 }}>Track potential customers, manage follow-ups, and convert to customers.</p>
      </div>

      <SummaryCards cards={summaryCards} />
      
      <div className="filter-section mt-4" style={{ marginBottom: '24px' }}>
        <div className="filter-grid" style={{ gridTemplateColumns: '2fr 1fr 1fr auto auto auto' }}>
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
            <label>Status</label>
            <select 
              className="form-control"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="New">New</option>
              <option value="Contacted">Contacted</option>
              <option value="Qualified">Qualified</option>
              <option value="Lost">Lost</option>
              <option value="Converted">Converted</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Source</label>
            <select 
              className="form-control"
              value={filterSource}
              onChange={(e) => setFilterSource(e.target.value)}
            >
              <option value="All">All Sources</option>
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Conference">Conference</option>
              <option value="Facebook">Facebook</option>
              <option value="Walk-in">Walk-in</option>
            </select>
          </div>
          <button className="btn btn-primary" style={{ height: '42px' }}>Apply</button>
          <button 
            className="btn btn-outline" 
            style={{ height: '42px' }}
            onClick={() => {
              setSearchTerm('')
              setFilterStatus('All')
              setFilterSource('All')
            }}
          >
            Reset
          </button>
          <button className="btn btn-primary" style={{ height: '42px' }} onClick={() => setShowModal(true)}>
            <i className="fas fa-plus"></i> Add Lead
          </button>
        </div>
      </div>
      
      <div className="card p-0" style={{ overflow: 'hidden' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Lead Name</th>
              <th>Company</th>
              <th>Contact Number</th>
              <th>Source</th>
              <th>Status</th>
              <th>Last Interaction Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.map((lead, i) => (
              <tr key={i}>
                <td>{lead.name}</td>
                <td>{lead.company}</td>
                <td>{lead.phone}</td>
                <td>{lead.source}</td>
                <td>
                  <span 
                    className={`badge ${getStatusBadgeClass(lead.status)}`}
                    style={getStatusStyle(lead.status)}
                  >
                    {lead.status}
                  </span>
                </td>
                <td>{lead.lastInteraction}</td>
                <td>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <button 
                      className="btn btn-sm" 
                      style={{ color: '#3B82F6', padding: '4px', background: 'transparent' }} 
                      title="View"
                      onClick={() => handleViewLead(lead)}
                    >
                      <i className="fas fa-eye" style={{ fontSize: '1.1rem' }}></i>
                    </button>
                    <button 
                      className="btn btn-sm" 
                      style={{ color: '#3B82F6', padding: '4px', background: 'transparent' }} 
                      title="Edit"
                      onClick={() => handleEditLead(lead)}
                    >
                      <i className="fas fa-edit" style={{ fontSize: '1.1rem' }}></i>
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedLead(lead)
                        setShowConvertModal(true)
                      }}
                      className="btn btn-sm" 
                      style={{ 
                        color: '#22C55E', 
                        padding: '6px 12px', 
                        background: 'rgba(34, 197, 94, 0.1)',
                        border: '1px solid rgba(34, 197, 94, 0.2)',
                        fontSize: '0.875rem',
                        borderRadius: '6px'
                      }}
                    >
                      <i className="fas fa-sync-alt"></i> Convert
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showEditModal && selectedLead && (
        <div className="modal-overlay" style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)' }}>
          <div className="modal-container" style={{ maxWidth: '550px', backgroundColor: '#1a1f2e', border: '1px solid #2d3748', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 24px 8px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0, color: '#fff' }}>Edit Lead - {selectedLead.name}</h2>
              <button 
                onClick={() => setShowEditModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.25rem', cursor: 'pointer', padding: '4px' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '16px 24px 24px 24px' }}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    name="fullName"
                    className="form-control" 
                    value={editFormData.fullName}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '10px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value={selectedLead.name}>{selectedLead.name}</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF', fontSize: '0.9rem' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Contact Number</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    name="contactNumber"
                    className="form-control" 
                    value={editFormData.contactNumber}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '10px 16px', color: '#fff', width: '100%' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Email</label>
                <input 
                  type="email" 
                  name="email"
                  className="form-control" 
                  value={editFormData.email}
                  onChange={handleEditInputChange}
                  style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '10px 16px', color: '#fff', width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Source</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    name="source"
                    className="form-control" 
                    value={editFormData.source}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '10px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value="Website">Website</option>
                    <option value="Referral">Referral</option>
                    <option value="Conference">Conference</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Walk-in">Walk-in</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF', fontSize: '0.9rem' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Status</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    name="status"
                    className="form-control" 
                    value={editFormData.status}
                    onChange={handleEditInputChange}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '10px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Lost">Lost</option>
                    <option value="Converted">Converted</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF', fontSize: '0.9rem' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', color: '#9CA3AF', marginBottom: '6px', fontSize: '0.85rem' }}>Notes</label>
                <textarea 
                  name="notes"
                  className="form-control" 
                  rows="3"
                  value={editFormData.notes}
                  onChange={handleEditInputChange}
                  style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%', resize: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                <button 
                  onClick={() => setShowEditModal(false)}
                  className="btn" 
                  style={{ padding: '8px 24px', border: '1px solid #374151', color: '#fff', borderRadius: '8px', background: 'transparent', fontWeight: '500', fontSize: '0.9rem' }}
                >
                  Cancel
                </button>
                <button 
                  onClick={() => setShowEditModal(false)}
                  className="btn" 
                  style={{ padding: '8px 24px', borderRadius: '8px', background: '#3B82F6', border: 'none', color: '#fff', fontWeight: '500', fontSize: '0.9rem' }}
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '600px' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>Add New Lead</h2>
              <button 
                onClick={() => setShowModal(false)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Full Name</label>
                  <input 
                    type="text" 
                    name="fullName"
                    className="form-control" 
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Company</label>
                  <input 
                    type="text" 
                    name="company"
                    className="form-control" 
                    placeholder="Company Name"
                    value={formData.company}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Contact Number</label>
                  <input 
                    type="text" 
                    name="contactNumber"
                    className="form-control" 
                    placeholder=""
                    value={formData.contactNumber}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Email</label>
                  <input 
                    type="email" 
                    name="email"
                    className="form-control" 
                    placeholder="example@gmai.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Company</label>
                  <input 
                    type="text" 
                    name="company2"
                    className="form-control" 
                    placeholder=""
                    value={formData.company2}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px' }}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Source</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="source"
                      className="form-control" 
                      value={formData.source}
                      onChange={handleInputChange}
                      style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="">Select Source</option>
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Conference">Conference</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Website</label>
                  <div style={{ position: 'relative' }}>
                    <select 
                      name="website"
                      className="form-control" 
                      value={formData.website}
                      onChange={handleInputChange}
                      style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px', appearance: 'none' }}
                    >
                      <option value="">Select Website</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-secondary)' }}></i>
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', color: 'var(--text-primary)', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                  <textarea 
                    name="notes"
                    className="form-control" 
                    rows="3"
                    value={formData.notes}
                    onChange={handleInputChange}
                    style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)', borderRadius: '8px', padding: '12px 16px', resize: 'none' }}
                  ></textarea>
                </div>
              </div>
              
              <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  type="button" 
                  className="btn btn-ghost" 
                  onClick={() => setShowModal(false)}
                  style={{ padding: '10px 32px' }}
                >
                  Close
                </button>
                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ padding: '10px 32px' }}
                >
                  Add Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showProfileModal && selectedLead && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '800px', backgroundColor: '#1a1f2e', color: '#fff' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '32px 32px 0 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '600', margin: 0 }}>Customer Profile - {selectedLead.name} ({selectedLead.company})</h2>
              <button 
                onClick={() => setShowProfileModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="modal-body" style={{ padding: '24px 32px' }}>
              {/* Quick Actions */}
              <div style={{ display: 'flex', gap: '12px', marginBottom: '32px' }}>
                <button 
                  onClick={() => setShowInteractionModal(true)}
                  className="btn" 
                  style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3B82F6', border: '1px solid #3B82F6', padding: '10px 20px', fontSize: '0.9rem' }}
                >
                  <i className="fas fa-phone-alt"></i> Log Integration
                </button>
                <button 
                  onClick={() => setShowDealModal(true)}
                  className="btn" 
                  style={{ background: 'rgba(245, 158, 11, 0.1)', color: '#F59E0B', border: '1px solid #F59E0B', padding: '10px 20px', fontSize: '0.9rem' }}
                >
                  <i className="fas fa-handshake"></i> Create Deal
                </button>
                {activeTab === 'Tasks (1)' ? (
                  <button className="btn" style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22C55E', border: '1px solid #22C55E', padding: '10px 20px', fontSize: '0.9rem' }}>
                    <i className="fas fa-list-ul"></i> Add Task
                  </button>
                ) : (
                  <button 
                    onClick={() => setShowConvertModal(true)}
                    className="btn" 
                    style={{ background: 'rgba(34, 197, 94, 0.1)', color: '#22C55E', border: '1px solid #22C55E', padding: '10px 20px', fontSize: '0.9rem' }}
                  >
                    <i className="fas fa-sync-alt"></i> Convert to customer
                  </button>
                )}
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: '24px', borderBottom: '1px solid #374151', marginBottom: '24px' }}>
                {['Basic Info', `Interactions (${selectedLead.interactions.length})`, `Deals (${selectedLead.dealsList.length})`, `Tasks (${selectedLead.tasksList.length})`].map(tab => (
                  <div 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{ 
                      padding: '12px 0', 
                      color: activeTab === tab ? '#3B82F6' : '#9CA3AF', 
                      borderBottom: activeTab === tab ? '2px solid #3B82F6' : 'none', 
                      cursor: 'pointer', 
                      fontWeight: activeTab === tab ? '500' : '400' 
                    }}
                  >
                    {tab}
                  </div>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === 'Basic Info' && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Name</label>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.name}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Company</label>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.company}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Contact Number</label>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.phone}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Email</label>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.email}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Source</label>
                      <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.source}</div>
                    </div>
                    <div>
                      <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Status</label>
                      <span 
                        className={`badge ${getStatusBadgeClass(selectedLead.status)}`}
                        style={getStatusStyle(selectedLead.status)}
                      >
                        {selectedLead.status}
                      </span>
                    </div>
                  </div>

                  <div style={{ marginBottom: '32px', borderBottom: '1px solid #374151', paddingBottom: '24px' }}>
                    <label style={{ display: 'block', color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '4px' }}>Notes</label>
                    <div style={{ fontSize: '1.1rem', fontWeight: '600' }}>{selectedLead.notes}</div>
                  </div>

                  <div style={{ marginBottom: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                      <i className="fas fa-chart-bar" style={{ color: '#3B82F6' }}></i>
                      <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '600' }}>Activity Summary</h3>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', textAlign: 'center' }}>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '8px' }}>Last Contacted</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{selectedLead.lastInteraction}</div>
                      </div>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '8px' }}>Total Deals</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700' }}>{selectedLead.deals}</div>
                      </div>
                      <div>
                        <div style={{ color: '#9CA3AF', fontSize: '0.85rem', marginBottom: '8px' }}>Conversion Status</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: '700', color: '#22C55E' }}>{selectedLead.conversionStatus}</div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab.startsWith('Interactions') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedLead.interactions.map((interaction, index) => (
                    <div key={index} style={{ 
                      padding: '20px', 
                      borderRadius: '12px', 
                      border: '1px solid #374151',
                      borderLeft: '4px solid #3B82F6',
                      backgroundColor: 'rgba(31, 41, 55, 0.5)'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '1.1rem', fontWeight: '700' }}>{interaction.type}</span>
                        <span style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>{interaction.date}</span>
                      </div>
                      <div style={{ color: '#E5E7EB' }}>{interaction.description}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab.startsWith('Deals') && (
                <div style={{ border: '1px solid #374151', borderRadius: '12px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ color: '#9CA3AF', borderBottom: '1px solid #374151' }}>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Deal Name</th>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Value</th>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Stage</th>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Expected Close</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedLead.dealsList.map((deal, index) => (
                        <tr key={index} style={{ borderBottom: index === selectedLead.dealsList.length - 1 ? 'none' : '1px solid #374151' }}>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{deal.name}</td>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{deal.value}</td>
                          <td style={{ padding: '16px' }}>
                            <span style={{ 
                              padding: '4px 12px', 
                              borderRadius: '20px', 
                              border: '1px solid #3B82F6', 
                              color: '#3B82F6',
                              fontSize: '0.85rem'
                            }}>
                              {deal.stage}
                            </span>
                          </td>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{deal.expectedClose}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab.startsWith('Tasks') && (
                <div style={{ border: '1px solid #374151', borderRadius: '12px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                      <tr style={{ color: '#9CA3AF', borderBottom: '1px solid #374151' }}>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Task Title</th>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Due Date</th>
                        <th style={{ padding: '16px', fontWeight: '500', textAlign: 'center' }}>Priority</th>
                        <th style={{ padding: '16px', fontWeight: '500' }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedLead.tasksList.map((task, index) => (
                        <tr key={index} style={{ borderBottom: index === selectedLead.tasksList.length - 1 ? 'none' : '1px solid #374151' }}>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{task.title}</td>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{task.dueDate}</td>
                          <td style={{ padding: '16px', textAlign: 'center' }}>
                            <span style={{ 
                              padding: '4px 16px', 
                              borderRadius: '4px', 
                              backgroundColor: task.priority === 'High' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)', 
                              color: task.priority === 'High' ? '#EF4444' : '#F59E0B',
                              border: `1px solid ${task.priority === 'High' ? '#EF4444' : '#F59E0B'}`,
                              fontSize: '0.85rem'
                            }}>
                              {task.priority}
                            </span>
                          </td>
                          <td style={{ padding: '16px', fontWeight: '600' }}>{task.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                className="btn btn-outline" 
                onClick={() => setShowProfileModal(false)}
                style={{ padding: '10px 32px', border: '1px solid #374151', color: '#fff' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {showInteractionModal && selectedLead && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', backgroundColor: '#1a1f2e', color: '#fff' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>Log Interaction - {selectedLead.name}</h2>
              <button 
                onClick={() => setShowInteractionModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Type</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    className="form-control"
                    value={interactionData.type}
                    onChange={(e) => setInteractionData({...interactionData, type: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value="Call">Call</option>
                    <option value="Email">Email</option>
                    <option value="Meeting">Meeting</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Date</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="form-control"
                    value={interactionData.date}
                    onChange={(e) => setInteractionData({...interactionData, date: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                  />
                  <i className="fas fa-calendar" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Notes</label>
                <textarea 
                  className="form-control"
                  rows="4"
                  placeholder="Enter interaction details..."
                  value={interactionData.notes}
                  onChange={(e) => setInteractionData({...interactionData, notes: e.target.value})}
                  style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%', resize: 'none' }}
                />
              </div>
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowInteractionModal(false)}
                className="btn" 
                style={{ padding: '10px 32px', border: '1px solid #374151', color: '#fff', borderRadius: '8px', background: 'transparent' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {showDealModal && selectedLead && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px', backgroundColor: '#1a1f2e', color: '#fff' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>Create Deal - {selectedLead.name}</h2>
              <button 
                onClick={() => setShowDealModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Deal Name</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    className="form-control"
                    value={dealData.name}
                    onChange={(e) => setDealData({...dealData, name: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value="">e.g., Software License</option>
                    <option value="Software License">Software License</option>
                    <option value="Consulting">Consulting</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Value (₱)</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="form-control"
                    value={dealData.value}
                    onChange={(e) => setDealData({...dealData, value: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Stage</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    className="form-control"
                    value={dealData.stage}
                    onChange={(e) => setDealData({...dealData, stage: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value="Proposal">Proposal</option>
                    <option value="Negotiation">Negotiation</option>
                    <option value="Closed Won">Closed Won</option>
                    <option value="Closed Lost">Closed Lost</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Expected Close Date</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="form-control"
                    value={dealData.expectedClose}
                    onChange={(e) => setDealData({...dealData, expectedClose: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                  />
                  <i className="fas fa-calendar" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end' }}>
              <button 
                onClick={() => setShowDealModal(false)}
                className="btn" 
                style={{ padding: '10px 32px', border: '1px solid #374151', color: '#fff', borderRadius: '8px', background: 'transparent' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {showConvertModal && selectedLead && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '600px', backgroundColor: '#1a1f2e', color: '#fff' }}>
            <div className="modal-header" style={{ borderBottom: 'none', padding: '24px 32px 12px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>Convert Lead to Customer - {selectedLead.name}</h2>
              <button 
                onClick={() => setShowConvertModal(false)}
                style={{ background: 'transparent', border: 'none', color: '#9CA3AF', fontSize: '1.5rem', cursor: 'pointer' }}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body" style={{ padding: '0 32px 24px 32px' }}>
              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Customer Name</label>
                <div style={{ position: 'relative' }}>
                  <select 
                    className="form-control"
                    value={convertData.name || selectedLead.name}
                    onChange={(e) => setConvertData({...convertData, name: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', appearance: 'none', width: '100%' }}
                  >
                    <option value={selectedLead.name}>{selectedLead.name}</option>
                  </select>
                  <i className="fas fa-chevron-down" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#9CA3AF' }}></i>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Company</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text" 
                    className="form-control"
                    value={convertData.company || selectedLead.company}
                    onChange={(e) => setConvertData({...convertData, company: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Contact Number</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text"
                    className="form-control" 
                    value={convertData.phone || selectedLead.phone}
                    onChange={(e) => setConvertData({...convertData, phone: e.target.value})}
                    style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                  />
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Email</label>
                <input 
                  type="email" 
                  className="form-control"
                  value={convertData.email || selectedLead.email}
                  onChange={(e) => setConvertData({...convertData, email: e.target.value})}
                  style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', color: '#fff', marginBottom: '8px', fontSize: '0.9rem' }}>Customer Address</label>
                <input 
                  type="text" 
                  className="form-control"
                  placeholder="Customer Address"
                  value={convertData.address}
                  onChange={(e) => setConvertData({...convertData, address: e.target.value})}
                  style={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', padding: '12px 16px', color: '#fff', width: '100%' }}
                />
              </div>
            </div>

            <div className="modal-footer" style={{ borderTop: 'none', padding: '0 32px 32px 32px', display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button 
                onClick={() => setShowConvertModal(false)}
                className="btn" 
                style={{ padding: '10px 24px', border: '1px solid #374151', color: '#fff', borderRadius: '8px', background: 'transparent' }}
              >
                Cancel
              </button>
              <button 
                onClick={() => setShowConvertModal(false)}
                className="btn btn-primary" 
                style={{ padding: '10px 24px', borderRadius: '8px' }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Leads