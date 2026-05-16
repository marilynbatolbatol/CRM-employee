const SummaryCards = ({ cards }) => {
  return (
    <div className="summary-grid">
      {cards.map((card, index) => (
        <div key={index} className="card summary-card text-center">
          <div className="icon-wrapper mx-auto" style={{ backgroundColor: card.iconBg, color: card.iconColor, width: '48px', height: '48px', fontSize: '1.4rem' }}>
            <i className={card.icon}></i>
          </div>
          <div className="summary-info">
            <div className="summary-subtitle" style={{ marginBottom: '8px', fontSize: '0.875rem' }}>{card.title}</div>
            <div className="summary-value" style={{ color: card.valueColor || 'white', fontSize: '1.75rem' }}>{card.value}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SummaryCards
