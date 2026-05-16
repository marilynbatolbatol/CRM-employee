import React, { useState } from 'react'

const Profile = () => {
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false)
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false)
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [passwordStep, setPasswordStep] = useState('change') // 'change', 'forgot-1', 'forgot-2', 'forgot-3'
  const [passwordError, setPasswordError] = useState(null)
  const [forgotInput, setForgotInput] = useState('')
  const [selectedFileName, setSelectedFileName] = useState('No file chosen')
  const [previewUrl, setPreviewUrl] = useState(null)
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john.doe@altivra.com',
    phone: '+63 912 345 6789',
    address: '123 Business Ave, Makati City',
    dob: '1990-05-15',
    emergencyContact: '+63 917 123 4567 (Jane Doe)'
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setSelectedFileName(file.name)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }
  return (
    <div className="profile-page">
      <div className="profile-header-actions">
        <div>
          <h1>Profile</h1>
          <p className="text-muted">Manage your personal and employment information</p>
        </div>
        <div className="action-buttons">
          <button className="btn btn-outline-alt" onClick={() => setIsPhotoModalOpen(true)}>
            <i className="fas fa-camera"></i> Photo
          </button>
          <button className="btn btn-primary-alt" onClick={() => setIsUpdateModalOpen(true)}>
            <i className="fas fa-edit"></i> Update
          </button>
          <button className="btn btn-outline-alt" onClick={() => {
            setPasswordStep('change')
            setIsPasswordModalOpen(true)
          }}>
            <i className="fas fa-lock"></i> Password
          </button>
          <button className="btn btn-outline-alt" onClick={() => setIsAuthModalOpen(true)}>
            <i className="fas fa-shield-alt"></i> Auth
          </button>
        </div>
      </div>

      <div className="profile-grid">
        <div className="card profile-card">
          <div className="card-header-with-icon">
            <div className="profile-avatar-placeholder">
              <i className="fas fa-user"></i>
            </div>
            <h3>Personal Information</h3>
          </div>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Full Name</span>
              <span className="info-value">{formData.fullName}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email</span>
              <span className="info-value">{formData.email}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Phone</span>
              <span className="info-value">{formData.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Address</span>
              <span className="info-value">{formData.address}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Date of Birth</span>
              <span className="info-value">{formData.dob}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Emergency Contact</span>
              <div className="info-value text-right">
                <div>{formData.emergencyContact}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="card profile-card">
          <div className="card-header-with-icon">
            <i className="fas fa-briefcase icon-blue"></i>
            <h3>Employment Information</h3>
          </div>
          <div className="info-list">
            <div className="info-item">
              <span className="info-label">Employee ID</span>
              <span className="info-value font-bold">ALT-1001</span>
            </div>
            <div className="info-item">
              <span className="info-label">Department</span>
              <span className="info-value">Sales</span>
            </div>
            <div className="info-item">
              <span className="info-label">Position</span>
              <span className="info-value font-bold">Sales Representative</span>
            </div>
            <div className="info-item">
              <span className="info-label">Hire Date</span>
              <span className="info-value">2024-06-15</span>
            </div>
            <div className="info-item">
              <span className="info-label">Supervisor</span>
              <span className="info-value">Sarah Johnson</span>
            </div>
            <div className="info-item">
              <span className="info-label">Work Location</span>
              <span className="info-value">Makati Office, Floor 12</span>
            </div>
            <div className="info-item">
              <span className="info-label">Employment Type</span>
              <span className="info-value">Full-time</span>
            </div>
          </div>
        </div>
      </div>

      <div className="card role-card">
        <div className="card-header-with-icon">
          <i className="fas fa-user-cog icon-purple"></i>
          <h3>Role & Permissions</h3>
        </div>
        <div className="role-info-item">
          <span className="info-label">Role:</span>
          <span className="role-value">Sales Representative</span>
        </div>
        <div className="role-divider"></div>
        <p className="role-note">* Role determines your access level. Contact administrator for changes.</p>
      </div>

      {isPhotoModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPhotoModalOpen(false)}>
          <div className="modal-container photo-upload-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Upload Profile Photo</h2>
            </div>
            <div className="modal-body text-center">
              <div className="profile-photo-preview-large">
                {previewUrl ? (
                  <img src={previewUrl} alt="Preview" className="preview-image" />
                ) : (
                  <i className="fas fa-user"></i>
                )}
              </div>
              <div className="file-upload-wrapper">
                <label className="file-upload-label">
                  <span className="btn-choose">Choose File</span>
                  <span className="file-name">{selectedFileName}</span>
                  <input 
                    type="file" 
                    className="hidden-input" 
                    accept="image/png, image/jpeg" 
                    onChange={handleFileChange}
                  />
                </label>
                <p className="file-hint">JPG or PNG, max 2MB</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-cancel" onClick={() => setIsPhotoModalOpen(false)}>Cancel</button>
              <button className="btn btn-confirm" onClick={() => setIsPhotoModalOpen(false)}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {isUpdateModalOpen && (
        <div className="modal-overlay" onClick={() => setIsUpdateModalOpen(false)}>
          <div className="modal-container" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Update Profile</h2>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="fullName"
                  className="form-control" 
                  value={formData.fullName} 
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  type="email" 
                  name="email"
                  className="form-control" 
                  value={formData.email} 
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input 
                  type="text" 
                  name="phone"
                  className="form-control" 
                  value={formData.phone} 
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input 
                  type="text" 
                  name="address"
                  className="form-control" 
                  value={formData.address} 
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Date of Birth</label>
                <div className="input-with-icon">
                  <input 
                    type="date" 
                    name="dob"
                    className="form-control" 
                    value={formData.dob} 
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Emergency Contact</label>
                <input 
                  type="text" 
                  name="emergencyContact"
                  className="form-control" 
                  value={formData.emergencyContact} 
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-cancel" onClick={() => setIsUpdateModalOpen(false)}>Cancel</button>
              <button className="btn btn-confirm" onClick={() => setIsUpdateModalOpen(false)}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {isPasswordModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPasswordModalOpen(false)}>
          <div className="modal-container password-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{passwordStep === 'change' ? 'Change Password' : 'Forgot Password'}</h2>
            </div>
            <div className="modal-body">
              {passwordStep === 'change' && (
                <>
                  <div className="form-group">
                    <label>Current Password</label>
                    <input type="password" className="form-control" placeholder="Enter Current Password" />
                  </div>
                  <div className="form-group">
                    <label>New Password</label>
                    <input type="password" className="form-control" placeholder="Min. 8 characters" />
                  </div>
                  <div className="form-group">
                    <label>Confirm New Password</label>
                    <input type="password" className="form-control" placeholder="Re-enter new password" />
                  </div>
                  <button className="btn btn-primary w-100 mt-4">Update password</button>
                  <div className="text-left mt-3">
                    <a href="#" className="forgot-password-link" onClick={(e) => {
                      e.preventDefault()
                      setPasswordStep('forgot-1')
                      setPasswordError(null)
                    }}>
                      <i className="fas fa-question-circle"></i> Forgot Password?
                    </a>
                  </div>
                </>
              )}

              {passwordStep === 'forgot-1' && (
                <>
                  <div className="form-group">
                    <label>Enter Email or Phone Number</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="email@example.com or +63 912 345 6789" 
                      value={forgotInput}
                      onChange={(e) => setForgotInput(e.target.value)}
                    />
                    {passwordError && <div className="error-message mt-2">{passwordError}</div>}
                  </div>
                  <button 
                    className="btn btn-primary w-100 mt-4"
                    onClick={() => {
                      if (!forgotInput) {
                        setPasswordError('Email or phone number is required')
                      } else {
                        setPasswordError(null)
                        setPasswordStep('forgot-2')
                      }
                    }}
                  >
                    Send verification code
                  </button>
                  <div className="mt-4">
                    <a href="#" className="back-link" onClick={(e) => {
                      e.preventDefault()
                      setPasswordStep('change')
                      setPasswordError(null)
                    }}>
                      <i className="fas fa-arrow-left"></i> Back to change password
                    </a>
                  </div>
                </>
              )}

              {passwordStep === 'forgot-2' && (
                <>
                  <div className="form-group">
                    <label>Verification code</label>
                    <input type="text" className="form-control" placeholder="6-digit code" />
                  </div>
                  <button 
                    className="btn btn-primary w-100 mt-4"
                    onClick={() => setPasswordStep('forgot-3')}
                  >
                    Verify code
                  </button>
                  <div className="flex-between mt-4">
                    <a href="#" className="back-link" onClick={(e) => {
                      e.preventDefault()
                      setPasswordStep('change')
                    }}>
                      <i className="fas fa-arrow-left"></i> Back to change password
                    </a>
                    <a href="#" className="resend-link" onClick={(e) => e.preventDefault()}>Resend code</a>
                  </div>
                </>
              )}

              {passwordStep === 'forgot-3' && (
                <>
                  <div className="form-group">
                    <label>New Password</label>
                    <input type="password" className="form-control" placeholder="Min. 8 characters" />
                  </div>
                  <div className="form-group">
                    <label>Confirm New Password</label>
                    <input type="password" className="form-control" placeholder="Re-enter new password" />
                  </div>
                  <button 
                    className="btn btn-primary w-100 mt-4"
                    onClick={() => setIsPasswordModalOpen(false)}
                  >
                    Reset Password
                  </button>
                  <div className="mt-4">
                    <a href="#" className="back-link" onClick={(e) => {
                      e.preventDefault()
                      setPasswordStep('change')
                    }}>
                      <i className="fas fa-arrow-left"></i> Back to change password
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {isAuthModalOpen && (
        <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
          <div className="modal-container auth-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Authentication & Security</h2>
            </div>
            <div className="modal-body">
              <div className="auth-info-rows">
                <div className="auth-info-row">
                  <span className="auth-label">Trusted devices</span>
                  <span className="auth-value">This browser (Chrome on Windows)</span>
                </div>
                <div className="auth-info-row">
                  <span className="auth-label">Recent login</span>
                  <span className="auth-value">Today, 10:23 AM from 192.168.1.1</span>
                </div>
                <div className="auth-info-row">
                  <span className="auth-label">Last password change</span>
                  <span className="auth-value">2026-04-15</span>
                </div>
              </div>

              <button className="btn btn-logout-others w-100 mt-4">
                Logout other devices
              </button>

              <div className="modal-footer pt-4 border-0">
                <button className="btn btn-primary" onClick={() => setIsAuthModalOpen(false)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Profile
