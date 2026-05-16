import { useState } from 'react'

const Payslips = () => {
  const [selectedSlip, setSelectedSlip] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [month, setMonth] = useState('All')
  const [year, setYear] = useState('All')

  const initialPayslips = [
    { period: 'Apr 16–30, 2026', basic: '₱25,000', net: '₱29,200', status: 'Pending', released: '---' },
    { period: 'Apr 1–15, 2026', basic: '₱25,000', net: '₱28,500', status: 'Paid', released: '2026-04-20' },
    { period: 'Mar 16–31, 2026', basic: '₱25,000', net: '₱25,200', status: 'Paid', released: '2026-04-05' },
    { period: 'Mar 1–15, 2026', basic: '₱25,000', net: '₱24,500', status: 'Paid', released: '2026-03-20' },
    { period: 'Feb 1–15, 2026', basic: '₱25,000', net: '₱26,800', status: 'Paid', released: '2026-02-20' },
    { period: 'Jan 16–31, 2026', basic: '₱25,000', net: '₱26,000', status: 'Paid', released: '2026-02-05' },
  ]

  const [filteredPayslips, setFilteredPayslips] = useState(initialPayslips)

  const handleApply = () => {
    let filtered = initialPayslips

    if (search) {
      filtered = filtered.filter(slip => 
        slip.period.toLowerCase().includes(search.toLowerCase()) || 
        slip.net.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (month !== 'All') {
      filtered = filtered.filter(slip => slip.period.toLowerCase().includes(month.toLowerCase().substring(0, 3)))
    }

    if (year !== 'All') {
      filtered = filtered.filter(slip => slip.period.includes(year))
    }

    setFilteredPayslips(filtered)
  }

  const handleReset = () => {
    setSearch('')
    setMonth('All')
    setYear('All')
    setFilteredPayslips(initialPayslips)
  }

  return (
    <div className="payslips-page" style={{ position: 'relative', zIndex: 100 }}>
      <h1>My Payslips</h1>
      <p className="text-muted">View and download your salary statements</p>

      <div className="payslip-summary-grid">
        <div className="card payslip-card">
          <div className="icon-box" style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6' }}>
            <i className="fas fa-wallet"></i>
          </div>
          <div className="label">Latest Net Pay</div>
          <div className="amount">₱28,500</div>
        </div>
        <div className="card payslip-card">
          <div className="icon-box" style={{ background: 'rgba(249, 115, 22, 0.2)', color: '#f97316' }}>
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="label">Total Gross YTD</div>
          <div className="amount">₱135,000</div>
        </div>
        <div className="card payslip-card">
          <div className="icon-box" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>
            <i className="fas fa-minus-circle"></i>
          </div>
          <div className="label">Total Deductions YTD</div>
          <div className="amount">₱4,000</div>
        </div>
        <div className="card payslip-card">
          <div className="icon-box" style={{ background: 'rgba(34, 197, 94, 0.2)', color: '#22c55e' }}>
            <i className="fas fa-check-circle"></i>
          </div>
          <div className="label">Total Net YTD</div>
          <div className="amount">₱131,000</div>
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-grid" style={{ marginBottom: '24px' }}>
          <div className="filter-group">
            <label>Search</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Period or amount..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-group">
            <label>Month</label>
            <select 
              className="form-control"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
            >
              <option>All</option>
              <option>January</option>
              <option>February</option>
              <option>March</option>
              <option>April</option>
              <option>May</option>
              <option>June</option>
              <option>July</option>
              <option>August</option>
              <option>September</option>
              <option>October</option>
              <option>November</option>
              <option>December</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Year</label>
            <select 
              className="form-control"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option>All</option>
              <option>2026</option>
              <option>2025</option>
              <option>2024</option>
            </select>
          </div>
          <button className="btn btn-primary" style={{ height: '42px' }} onClick={handleApply}>Apply</button>
          <button className="btn btn-outline" style={{ height: '42px' }} onClick={handleReset}>Reset</button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Pay Period</th>
                <th>Basic Salary</th>
                <th>Net Pay</th>
                <th>Status</th>
                <th>Date Released</th>
                <th style={{ textAlign: 'center' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredPayslips.map((slip, i) => (
                <tr 
                  key={i}
                  onClick={() => {
                    setSelectedSlip(slip)
                    setIsModalOpen(true)
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <td style={{ color: 'var(--accent-blue)', fontWeight: '500' }}>
                    {slip.period}
                  </td>
                  <td>{slip.basic}</td>
                  <td className={slip.status === 'Paid' ? 'text-success' : ''} style={{ fontWeight: '600' }}>
                    {slip.net}
                  </td>
                  <td>
                    <span className={`badge badge-${slip.status.toLowerCase()}`}>
                      {slip.status}
                    </span>
                  </td>
                  <td>{slip.released}</td>
                  <td style={{ textAlign: 'center' }}>
                    <i className="fas fa-download download-btn"></i>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {isModalOpen && selectedSlip && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h2>Payslip - {selectedSlip.period}</h2>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                {/* Earnings */}
                <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#22c55e' }}>
                    <i className="fas fa-coins"></i>
                    <span style={{ fontWeight: '600' }}>Earnings</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>Basic Salary</span>
                      <span>₱25,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>Allowances</span>
                      <span>₱3,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>Overtime Pay</span>
                      <span>₱500</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: '#94a3b8' }}>Bonuses</span>
                      <span>₱0</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', paddingTop: '5px' }}>
                      <span>Gross Pay</span>
                      <span>₱28,500</span>
                    </div>
                  </div>
                </div>

                {/* Deductions */}
                <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#ef4444' }}>
                    <i className="fas fa-minus-circle"></i>
                    <span style={{ fontWeight: '600' }}>Deductions</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>Late / Absences</span>
                      <span>₱0</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>Tax</span>
                      <span>₱2,000</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>SSS</span>
                      <span>₱1,350</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                      <span style={{ color: '#94a3b8' }}>PhilHealth</span>
                      <span>₱900</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', paddingBottom: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ color: '#94a3b8' }}>Pag-IBIG</span>
                      <span>₱100</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', paddingTop: '5px' }}>
                      <span>Total Deductions</span>
                      <span>₱4,350</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: '#3b82f6' }}>
                  <i className="fas fa-file-invoice-dollar"></i>
                  <span style={{ fontWeight: '600' }}>Summary</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem' }}>
                    <span style={{ color: '#94a3b8' }}>Gross Pay</span>
                    <span>₱28,500</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.95rem', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    <span style={{ color: '#94a3b8' }}>Total Deductions</span>
                    <span>₱4,350</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '1.1rem', color: '#22c55e' }}>
                    <span>Net Pay</span>
                    <span>₱24,150</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary">
                 Download PDF
              </button>
              <button 
                className="btn btn-outline" 
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payslips
