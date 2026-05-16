import { useState, useEffect, useRef } from 'react'

const TimeTracker = () => {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState(null)
  const [checkOutTime, setCheckOutTime] = useState(null)
  const [startTime, setStartTime] = useState(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [location, setLocation] = useState(null)
  const [address, setAddress] = useState('')
  const [ipAddress, setIpAddress] = useState('')
  const [logs, setLogs] = useState([])
  const timerRef = useRef(null)

  // Update current time clock
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (checkedIn && startTime) {
      timerRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTime)
      }, 1000)
    } else {
      clearInterval(timerRef.current)
    }
    return () => clearInterval(timerRef.current)
  }, [checkedIn, startTime])

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000)
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    return `${hours.toString().padStart(2, '0')} : ${minutes.toString().padStart(2, '0')} : ${seconds.toString().padStart(2, '0')}`
  }

  const getIpAddress = async () => {
    try {
      const response = await fetch('https://api.ipify.org?format=json')
      const data = await response.json()
      setIpAddress(data.ip)
      return data.ip
    } catch (error) {
      console.error('Error fetching IP:', error)
      return 'Unknown'
    }
  }

  const getAddress = async (lat, lng) => {
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`)
      const data = await response.json()
      setAddress(data.display_name)
      return data.display_name
    } catch (error) {
      console.error('Error fetching address:', error)
      return 'Address unavailable'
    }
  }

  const handleCheckIn = async () => {
    const now = Date.now()
    const timeString = new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setStartTime(now)
    setCheckInTime(timeString)
    setCheckOutTime(null)
    setCheckedIn(true)
    
    getIpAddress()

    const newLog = {
      type: 'Check In',
      time: timeString,
      timestamp: now
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const loc = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          }
          setLocation(loc)
          const addr = await getAddress(loc.lat, loc.lng)
          setLogs(prev => [{ ...newLog, location: addr || `${loc.lat.toFixed(4)}, ${loc.lng.toFixed(4)}` }, ...prev])
        },
        (error) => {
          console.error('Error capturing location:', error)
          setLocation('Location access denied')
          setLogs(prev => [{ ...newLog, location: 'Access denied' }, ...prev])
        }
      )
    } else {
      setLocation('Geolocation not supported')
      setLogs(prev => [{ ...newLog, location: 'Not supported' }, ...prev])
    }
  }

  const handleCheckOut = async () => {
    const now = Date.now()
    const timeString = new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setCheckOutTime(timeString)
    
    const logData = {
      type: 'Check Out',
      time: timeString,
      timestamp: now,
      duration: formatTime(elapsedTime)
    }

    const finalizeCheckOut = (locationInfo = null) => {
      const finalLog = locationInfo ? { ...logData, location: locationInfo } : logData
      setLogs(prev => [finalLog, ...prev])
      setCheckedIn(false)
      setStartTime(null)
      setElapsedTime(0)
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude
          const lng = position.coords.longitude
          const addr = await getAddress(lat, lng)
          finalizeCheckOut(addr || `${lat.toFixed(4)}, ${lng.toFixed(4)}`)
        },
        (error) => {
          console.error('Error capturing checkout location:', error)
          finalizeCheckOut('Location access denied')
        }
      )
    } else {
      finalizeCheckOut('Geolocation not supported')
    }
  }

  const displayDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  })

  const displayTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  })

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">
          <i className="fas fa-clock" style={{ color: '#22c55e' }}></i>
          <span>Time Tracker</span>
        </div>
        <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{displayDate}</div>
      </div>
      
      <div className="time-tracker-content">
        <div className="timer-display" style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0' }}>
          {displayTime}
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', textAlign: 'left' }}>
          <div>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Check In</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: checkInTime ? 'var(--accent-orange)' : 'var(--text-secondary)' }}>
              {checkInTime || '--:--'}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Check Out</div>
            <div style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-secondary)' }}>
              {checkedIn ? 'Ongoing' : (checkOutTime || '--:--')}
            </div>
          </div>
        </div>

        {checkedIn && (
          <div style={{ 
            background: 'rgba(0,0,0,0.03)', 
            padding: '12px', 
            borderRadius: '8px', 
            marginBottom: '16px',
            textAlign: 'left',
            fontSize: '12px',
            border: '1px solid var(--border-color)'
          }}>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '4px' }}>IN</div>
            {address && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '4px' }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#ef4444', marginTop: '2px' }}></i>
                <span>{address}</span>
              </div>
            )}
            {ipAddress && (
              <div style={{ display: 'flex', gap: '8px', color: 'var(--text-secondary)' }}>
                <i className="fas fa-globe" style={{ color: 'var(--accent-blue)', marginTop: '2px' }}></i>
                <span>{ipAddress}</span>
              </div>
            )}
          </div>
        )}
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {!checkedIn ? (
            <button className="btn btn-green check-btn" onClick={handleCheckIn} style={{ width: '100%', padding: '12px' }}>
              <i className="fas fa-sign-in-alt" style={{ marginRight: '8px' }}></i>
              Check In
            </button>
          ) : (
            <button className="btn btn-red check-btn" onClick={handleCheckOut} style={{ width: '100%', padding: '12px' }}>
              <i className="fas fa-sign-out-alt" style={{ marginRight: '8px' }}></i>
              Check Out
            </button>
          )}
        </div>

        {checkedIn && (
          <div style={{ fontSize: '12px', color: '#f97316', marginTop: '12px' }}>
            <i className="fas fa-circle" style={{ fontSize: '8px', marginRight: '6px' }}></i>
            Working for: {formatTime(elapsedTime)}
          </div>
        )}

        {logs.length > 0 && (
          <div style={{ marginTop: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', marginBottom: '8px', color: 'var(--text-secondary)' }}>Recent Activity</div>
            <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
              {logs.map((log, i) => (
                <div key={i} style={{ 
                  fontSize: '11px', 
                  padding: '8px', 
                  borderRadius: '6px', 
                  background: 'rgba(0,0,0,0.02)', 
                  marginBottom: '8px',
                  textAlign: 'left',
                  border: '1px solid rgba(0,0,0,0.05)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <strong style={{ color: log.type === 'Check In' ? 'var(--accent-green)' : 'var(--accent-red)' }}>{log.type}</strong>
                    <span style={{ color: 'var(--text-secondary)' }}>{log.time}</span>
                  </div>
                  {log.location && (
                    <div style={{ color: 'var(--text-secondary)', display: 'flex', gap: '4px' }}>
                      <i className="fas fa-map-marker-alt" style={{ fontSize: '10px', marginTop: '2px' }}></i>
                      <span>{log.location}</span>
                    </div>
                  )}
                  {log.duration && (
                    <div style={{ marginTop: '4px', fontWeight: '600', color: 'var(--accent-blue)' }}>
                      Duration: {log.duration}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TimeTracker
