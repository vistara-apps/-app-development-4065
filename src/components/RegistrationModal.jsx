import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

function RegistrationModal({ isOpen, onClose }) {
  const navigate = useNavigate()
  const { registerUser } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    skills: ''
  })
  const [step, setStep] = useState(1)

  if (!isOpen) return null

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const userData = {
      ...formData,
      skills: formData.skills.split(',').map(skill => skill.trim()).filter(Boolean)
    }
    
    registerUser(userData)
    onClose()
    navigate('/dashboard')
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 style={{ marginBottom: '20px' }}>Welcome to HackBox!</h2>
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
            {[1, 2, 3].map(num => (
              <div key={num} style={{
                width: '8px',
                height: '8px',
                borderRadius: '4px',
                background: step >= num ? '#667eea' : '#e5e7eb'
              }} />
            ))}
          </div>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>Step {step} of 3</p>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Basic Information</h3>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  className="form-input"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input 
                  className="form-input"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter your email address"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Professional Details</h3>
              <div className="form-group">
                <label className="form-label">Role</label>
                <select 
                  className="form-input"
                  required
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                >
                  <option value="">Select your role</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="Full-Stack Developer">Full-Stack Developer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="UX Designer">UX Designer</option>
                  <option value="UI Designer">UI Designer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="Mobile Developer">Mobile Developer</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h3 style={{ marginBottom: '16px' }}>Skills & Expertise</h3>
              <div className="form-group">
                <label className="form-label">Skills</label>
                <textarea 
                  className="form-input"
                  required
                  rows={4}
                  value={formData.skills}
                  onChange={(e) => handleInputChange('skills', e.target.value)}
                  placeholder="Enter your skills separated by commas (e.g., React, Python, UI Design, Project Management)"
                />
                <small style={{ color: '#6b7280' }}>
                  List your technical and professional skills to help with team formation
                </small>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              {step > 1 && (
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setStep(step - 1)}
                >
                  Back
                </button>
              )}
              
              {step < 3 ? (
                <button 
                  type="button" 
                  className="btn"
                  onClick={handleNext}
                  disabled={
                    (step === 1 && (!formData.name || !formData.email)) ||
                    (step === 2 && !formData.role)
                  }
                >
                  Next
                </button>
              ) : (
                <button 
                  type="submit" 
                  className="btn"
                  disabled={!formData.skills}
                >
                  Complete Registration
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegistrationModal