import React, { useState } from 'react'

const Calendar = () => {
  const [selectedDay, setSelectedDay] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false)
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false)

  const events = {
    1: [{ type: 'call', text: '[ABC Corp] Call client for feedback' }],
    2: [{ type: 'meeting', text: '[ABC Corp] Kickoff with ABC Corp' }],
    3: [{ type: 'task', text: '[Task] Prepare Q1 sales report' }],
    5: [{ type: 'deadline', text: '[Deadline] Submit quarterly forecast' }],
    7: [{ type: 'meeting', text: '[Global Industries] Product demo' }],
    8: [{ type: 'task', text: '[ABC Corp] Send proposal to ABC Corp' }],
    9: [{ type: 'event', text: '[Event] Team building' }],
    10: [{ type: 'call', text: '[XYZ Ltd] Follow up with XYZ Ltd' }],
    12: [{ type: 'deadline', text: '[ABC Corp] Contract renewal deadline' }],
    14: [{ type: 'meeting', text: '[Meeting] Q1 review with manager' }],
    15: [{ type: 'task', text: '[Task] Research competitors' }],
    16: [{ type: 'event', text: '[Event] Industry webinar' }],
    19: [
      { 
        type: 'meeting', 
        title: 'Sales alignment meeting', 
        subtext: 'Type: Deadline'
      },
      { 
        type: 'call', 
        title: 'Client check-in call', 
        subtext: 'Type: Call\nCustomer: Global Industries' 
      },
      { 
        type: 'deadline', 
        title: 'Proposal submission', 
        subtext: 'Type: Deadline\nCustomer: XYZ Ltd' 
      },
      { 
        type: 'task', 
        title: 'Update CRM notes', 
        subtext: 'Type: Task' 
      },
      { 
        type: 'event', 
        title: 'Project celebration', 
        subtext: 'Type: Event' 
      }
    ],
    20: [{ type: 'call', text: '[FinServe] Call FinServe' }],
    23: [
      { type: 'meeting', title: 'Meeting with XYZ Ltd', subtext: 'Type: Meeting\nCustomer: XYZ Ltd' },
      { type: 'call', title: 'Call tech support', subtext: 'Type: Call' },
      { type: 'deadline', title: 'Project milestone', subtext: 'Type: Deadline\nCustomer: Global Industries' },
      { type: 'task', title: 'Team lunch', subtext: 'Type: Task' },
      { type: 'event', title: 'Code review', subtext: 'Type: Event' }
    ],
    24: [
      { type: 'meeting', title: 'Strategy session', subtext: 'Type: Meeting' },
      { type: 'call', title: 'Call with prospect', subtext: 'Type: Call' },
      { type: 'deadline', title: 'Invoicing deadline', subtext: 'Type: Deadline' },
      { type: 'task', title: 'Review quarterly goals', subtext: 'Type: Task' },
      { type: 'event', title: 'Update project timeline', subtext: 'Type: Event' }
    ],
    25: [
      { type: 'meeting', text: '[RetailPlus] Saturday follow-up' },
      { type: 'call', text: '[Call] Weekly report' },
      { type: 'deadline', text: '[Deadline] Weekly report' },
      { type: 'task', text: '[Task] Prepare presentation' }
    ],
    27: [{ type: 'task', text: '[Task] Monthly sales report' }],
    28: [{ type: 'event', text: '[Event] All-hands meeting' }],
    29: [{ type: 'meeting', text: '[Meeting] Team sync' }],
    30: [
      { type: 'deadline', text: '[Deadline] End of month report' },
      { type: 'task', text: '[Task] Update deal pipeline' }
    ]
  }

  const days = []
  // Previous month days
  for (let i = 29; i <= 31; i++) {
    days.push({ day: i, currentMonth: false })
  }
  // Current month days
  for (let i = 1; i <= 30; i++) {
    days.push({ day: i, currentMonth: true, events: events[i] || [] })
  }
  // Next month days
  for (let i = 1; i <= 2; i++) {
    days.push({ day: i, currentMonth: false })
  }

  const handleDayClick = (day) => {
    if (day.currentMonth) {
      setSelectedDay(day)
      setIsModalOpen(true)
    }
  }

  const getEventIcon = (type) => {
    switch (type) {
      case 'meeting': return 'fa-handshake'
      case 'call': return 'fa-phone'
      case 'deadline': return 'fa-hourglass-half'
      case 'task': return 'fa-list-ul'
      case 'event': return 'fa-calendar-alt'
      default: return 'fa-circle'
    }
  }

  return (
    <div className="calendar-page">
      <div className="flex-between">
        <div>
          <h1>Calendar</h1>
          <p className="text-muted">View tasks & meetings – click on any day or event</p>
        </div>
        <div className="flex-gap">
          <button className="btn btn-primary" onClick={() => setIsScheduleModalOpen(true)}>
            <i className="fas fa-plus"></i> Schedule Meeting
          </button>
          <button className="btn btn-primary" onClick={() => setIsAddTaskModalOpen(true)}>
            <i className="fas fa-list"></i> Add Task
          </button>
        </div>
      </div>

      <div className="calendar-tabs">
        <button className="tab active">Month</button>
        <button className="tab">Week</button>
      </div>

      <div className="calendar-container">
        <div className="calendar-nav">
          <button className="btn-nav">
            <i className="fas fa-chevron-left"></i> Prev
          </button>
          <div className="current-month">April 2026</div>
          <button className="btn-nav">
            Next <i className="fas fa-chevron-right"></i>
          </button>
        </div>

        <div className="calendar-legend">
          <div className="legend-item">
            <span className="dot meeting"></span> Meeting
          </div>
          <div className="legend-item">
            <span className="dot call"></span> Call
          </div>
          <div className="legend-item">
            <span className="dot deadline"></span> Deadline
          </div>
          <div className="legend-item">
            <span className="dot task"></span> Task
          </div>
          <div className="legend-item">
            <span className="dot event"></span> Event
          </div>
        </div>

        <div className="calendar-main-grid">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className="weekday-header">
              {day}
            </div>
          ))}
          {days.map((item, index) => (
            <div
              key={index}
              className={`calendar-cell ${!item.currentMonth ? 'other-month' : ''}`}
              onClick={() => handleDayClick(item)}
              style={{ cursor: item.currentMonth ? 'pointer' : 'default' }}
            >
              <div className="day-number">{item.day}</div>
              <div className="cell-events">
                {item.events?.slice(0, 3).map((event, eIdx) => (
                  <div key={eIdx} className={`event-pill ${event.type}`}>
                    {event.title || event.text}
                  </div>
                ))}
                {item.events?.length > 3 && (
                  <div className="event-pill more">
                    +{item.events.length - 3} more
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && selectedDay && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-container event-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Events on 2026-04-{selectedDay.day.toString().padStart(2, '0')}</h2>
            </div>
            <div className="modal-body">
              {selectedDay.events && selectedDay.events.length > 0 ? (
                <div className="modal-event-list">
                  {selectedDay.events.map((event, idx) => (
                    <div key={idx} className="modal-event-item">
                      <div className={`event-icon-wrapper ${event.type}`}>
                        <i className={`fas ${getEventIcon(event.type)}`}></i>
                      </div>
                      <div className="event-details">
                        <div className="event-title">{event.title || event.text}</div>
                        <div className="event-subtext">
                          {event.subtext ? event.subtext.split('\n').map((line, i) => (
                            <div key={i}>{line}</div>
                          )) : `Type: ${event.type.charAt(0).toUpperCase() + event.type.slice(1)}`}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-events">No events scheduled for this day.</p>
              )}
            </div>
            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setIsModalOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
      {isScheduleModalOpen && (
        <div className="modal-overlay" onClick={() => setIsScheduleModalOpen(false)}>
          <div className="modal-container schedule-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Schedule Meeting</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Meeting Title</label>
                <input type="text" className="form-control" placeholder="e.g., Call with ABC Corp" />
              </div>
              <div className="form-group">
                <label>Customer (optional)</label>
                <input type="text" className="form-control" placeholder="e.g., ABC Corp" />
              </div>
              <div className="form-group">
                <label>Date (optional)</label>
                <div className="input-with-icon">
                  <input type="text" className="form-control" placeholder="e.g., ABC Corp" />
                  <i className="fas fa-calendar"></i>
                </div>
              </div>
              <div className="form-group">
                <label>Notes (optional)</label>
                <textarea className="form-control" placeholder="" rows="4"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setIsScheduleModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setIsScheduleModalOpen(false)}>Confirm</button>
            </div>
          </div>
        </div>
      )}
      {isAddTaskModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAddTaskModalOpen(false)}>
          <div className="modal-container schedule-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Task</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Task Title</label>
                <input type="text" className="form-control" placeholder="e.g., Prepare Q1 sales report" />
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select className="form-control">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Due Date</label>
                <div className="input-with-icon">
                  <input type="date" className="form-control" />
                </div>
              </div>
              <div className="form-group">
                <label>Notes (optional)</label>
                <textarea className="form-control" placeholder="Add any details..." rows="4"></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setIsAddTaskModalOpen(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setIsAddTaskModalOpen(false)}>Add Task</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Calendar
