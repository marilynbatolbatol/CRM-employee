const QuickActions = ({ onAddLead, onLogInteraction, onRequestLeave, onNewTask }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <i className="fas fa-bolt" style={{ color: '#f97316' }}></i>
          <span>Quick Actions</span>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px' }}>
        <button 
          className="btn btn-outline" 
          onClick={onAddLead}
          style={{ color: '#3b82f6', borderColor: 'rgba(59, 130, 246, 0.5)', background: 'rgba(59, 130, 246, 0.05)' }}
        >
          <i className="fas fa-plus-circle"></i> Add Lead
        </button>
        <button 
          className="btn btn-outline" 
          onClick={onLogInteraction}
          style={{ color: '#22c55e', borderColor: 'rgba(34, 197, 94, 0.5)', background: 'rgba(34, 197, 94, 0.05)' }}
        >
          <i className="fas fa-phone-alt"></i> Log Interaction
        </button>
        <button 
          className="btn btn-outline" 
          onClick={onRequestLeave}
          style={{ color: '#f97316', borderColor: 'rgba(249, 115, 22, 0.5)', background: 'rgba(249, 115, 22, 0.05)' }}
        >
          <i className="fas fa-calendar-week"></i> Request Leave
        </button>
      </div>
      
      <button 
        className="btn btn-outline" 
        onClick={onNewTask}
        style={{ width: '100%', color: '#f97316', borderColor: 'rgba(249, 115, 22, 0.5)', background: 'rgba(249, 115, 22, 0.05)', padding: '12px' }}
      >
        <i className="fas fa-tasks"></i> New Task
      </button>
    </div>
  )
}

export default QuickActions
