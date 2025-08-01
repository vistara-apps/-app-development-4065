import React, { useState } from 'react'
import { useApp } from '../context/AppContext'

function ProjectSubmissionModal({ isOpen, onClose }) {
  const { teams, submitProject } = useApp()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    teamId: '',
    repository: '',
    demo: ''
  })

  if (!isOpen) return null

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submitProject(formData)
    onClose()
    setFormData({
      name: '',
      description: '',
      teamId: '',
      repository: '',
      demo: ''
    })
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 style={{ marginBottom: '20px' }}>Submit Project</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Project Name</label>
            <input 
              className="form-input"
              type="text"
              required
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter your project name"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea 
              className="form-input"
              required
              rows={4}
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe your project, its purpose, and key features..."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Team</label>
            <select 
              className="form-input"
              required
              value={formData.teamId}
              onChange={(e) => handleInputChange('teamId', e.target.value)}
            >
              <option value="">Select your team</option>
              {teams.map(team => (
                <option key={team.id} value={team.id}>
                  {team.name} ({team.members.length} members)
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Repository URL (Optional)</label>
            <input 
              className="form-input"
              type="url"
              value={formData.repository}
              onChange={(e) => handleInputChange('repository', e.target.value)}
              placeholder="https://github.com/yourteam/project"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Demo URL (Optional)</label>
            <input 
              className="form-input"
              type="url"
              value={formData.demo}
              onChange={(e) => handleInputChange('demo', e.target.value)}
              placeholder="https://yourproject-demo.com"
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn">
              Submit Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProjectSubmissionModal