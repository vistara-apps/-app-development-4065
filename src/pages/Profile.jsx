import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { User, Settings, Award, Calendar } from 'lucide-react'

function Profile() {
  const { user, tasks, projects } = useApp()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState(user || {})

  if (!user) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Please complete your registration to view your profile</h2>
        </div>
      </div>
    )
  }

  const userTasks = tasks.filter(task => task.assignee === user.id)
  const completedTasks = userTasks.filter(task => task.completed)
  const userProjects = projects.filter(project => 
    project.teamId && projects.some(p => p.teamId === project.teamId)
  )

  const handleSave = () => {
    // In a real app, this would update the user in the backend
    setEditing(false)
    alert('Profile updated successfully!')
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="container">
      <div className="grid grid-2">
        {/* Profile Information */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ display: 'flex', alignItems: 'center' }}>
              <User size={24} style={{ marginRight: '8px' }} />
              Profile
            </h2>
            <button 
              className={`btn ${editing ? 'btn-success' : 'btn-secondary'}`}
              onClick={editing ? handleSave : () => setEditing(true)}
            >
              {editing ? 'Save' : 'Edit'}
            </button>
          </div>

          <div className="form-group">
            <label className="form-label">Full Name</label>
            {editing ? (
              <input 
                className="form-input"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            ) : (
              <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                {user.name}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            {editing ? (
              <input 
                className="form-input"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            ) : (
              <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                {user.email}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Role</label>
            {editing ? (
              <input 
                className="form-input"
                value={formData.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
              />
            ) : (
              <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
                {user.role}
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Skills</label>
            <div style={{ padding: '12px', background: '#f9fafb', borderRadius: '8px' }}>
              {user.skills.map(skill => (
                <span key={skill} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
            {editing && (
              <small style={{ color: '#6b7280' }}>
                Skill editing coming soon - contact admin to update skills
              </small>
            )}
          </div>
        </div>

        {/* Activity Overview */}
        <div>
          <div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <Award size={20} style={{ marginRight: '8px' }} />
              Activity Overview
            </h3>
            
            <div className="grid grid-2">
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#667eea' }}>
                  {userProjects.length}
                </div>
                <div style={{ color: '#6b7280' }}>Projects</div>
              </div>
              
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#10b981' }}>
                  {completedTasks.length}
                </div>
                <div style={{ color: '#6b7280' }}>Completed Tasks</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
              <Calendar size={20} style={{ marginRight: '8px' }} />
              Recent Activity
            </h3>
            
            <div>
              {userTasks.length === 0 ? (
                <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>
                  No recent activity
                </p>
              ) : (
                userTasks.slice(0, 5).map(task => (
                  <div key={task.id} style={{
                    padding: '12px',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    marginBottom: '8px'
                  }}>
                    <div style={{ fontWeight: '500', marginBottom: '4px' }}>
                      {task.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#6b7280' }}>
                      Due: {task.dueDate.toLocaleDateString()} • 
                      <span style={{ 
                        color: task.completed ? '#10b981' : '#f59e0b',
                        marginLeft: '4px'
                      }}>
                        {task.completed ? 'Completed' : 'Pending'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile