const DashboardListCard = ({ title, icon, items, type, headerAction, iconColor, onItemAction, onFooterAction }) => {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <i className={icon} style={{ color: iconColor }}></i>
          <span>{title}</span>
        </div>
        {headerAction && (
          <button 
            className="btn btn-outline" 
            style={{ fontSize: '12px', padding: '4px 12px' }}
            onClick={() => onItemAction && onItemAction(headerAction)}
          >
            <i className={headerAction.icon}></i> {headerAction.label}
          </button>
        )}
      </div>

      <div className="list-content">
        {items.map((item, index) => (
          <div key={index} className="list-item">
            <div className="item-left">
              {item.time && <div className="item-time">{item.time}</div>}
              {item.icon && (
                <div className="icon-wrapper" style={{ margin: 0, width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)' }}>
                  <i className={item.icon} style={{ color: item.iconColor, fontSize: '14px' }}></i>
                </div>
              )}
              <div className="item-main">
                <h4>{item.title}</h4>
                <p>{item.subtitle}</p>
              </div>
            </div>
            {item.button && (
              <button 
                className="btn btn-outline" 
                style={{ fontSize: '11px', padding: '4px 12px', borderRadius: '8px' }}
                onClick={() => onItemAction && onItemAction(item)}
              >
                {item.button}
              </button>
            )}
            {item.badge && (
              <span className={`badge badge-${item.badge.toLowerCase()}`}>
                {item.badge}
              </span>
            )}
            {item.timestamp && (
              <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {item.timestamp}
              </span>
            )}
          </div>
        ))}
        
        {type === 'leave' && (
          <button 
            className="btn btn-outline" 
            style={{ width: '100%', marginTop: '16px', color: 'var(--accent-blue)', borderColor: 'rgba(59, 130, 246, 0.5)', background: 'rgba(59, 130, 246, 0.05)' }}
            onClick={onFooterAction}
          >
            <i className="fas fa-plus-circle"></i> New Request
          </button>
        )}
      </div>
    </div>
  )
}

export default DashboardListCard
