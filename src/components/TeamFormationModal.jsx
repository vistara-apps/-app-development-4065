import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Bot, Users } from 'lucide-react'

function TeamFormationModal({ isOpen, onClose }) {
  const { users, createTeam, isLoading } = useApp()
  const [formationType, setFormationType] = useState('auto')
  const [teamCount, setTeamCount] = useState(2)
  const [teamName, setTeamName] = useState('')
  const [selectedMembers, setSelectedMembers] = useState([])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      if (formationType === 'auto') {
        await createTeam({ autoGenerate: true, teamCount })
      } else {
        await createTeam({ 
          name: teamName, 
          members: selectedMembers,
          autoGenerate: false 
        })
      }
      onClose()
    } catch (error) {
      alert('Error creating teams: ' + error.message)
    }
  }

  const toggleMember = (userId) => {
    setSelectedMembers(prev => 
      prev.includes(userId) 
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 style={{ marginBottom: '20px' }}>Team Formation</h2>
        
        <div style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input 
                type="radio"
                name="formationType"
                value="auto"
                checked={formationType === 'auto'}
                onChange={(e) => setFormationType(e.target.value)}
                style={{ marginRight: '8px' }}
              />
              <Bot size={20} style={{ marginRight: '8px' }} />
              AI-Powered Formation
            </label>
            
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input 
                type="radio"
                name="formationType"
                value="manual"
                checked={formationType === 'manual'}
                onChange={(e) => setFormationType(e.target.value)}
                style={{ marginRight: '8px' }}
              />
              <Users size={20} style={{ marginRight: '8px' }} />
              Manual Selection
            </label>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {formationType === 'auto' ? (
            <div>
              <div className="alert alert-success">
                Our AI will analyze participant skills and create balanced teams with complementary expertise.
              </div>
              
              <div className="form-group">
                <label className="form-label">Number of Teams</label>
                <input 
                  className="form-input"
                  type="number"
                  min="1"
                  max="10"
                  value={teamCount}
                  onChange={(e) => setTeamCount(parseInt(e.target.value))}
                  required
                />
                <small style={{ color: '#6b7280' }}>
                  We'll distribute {users.length} participants into {teamCount} balanced teams
                </small>
              </div>
            </div>
          ) : (
            <div>
              <div className="form-group">
                <label className="form-label">Team Name</label>
                <input 
                  className="form-input"
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Select Members</label>
                <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                  {users.map(user => (
                    <label key={user.id} style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      padding: '12px',
                      borderBottom: '1px solid #f3f4f6',
                      cursor: 'pointer'
                    }}>
                      <input 
                        type="checkbox"
                        checked={selectedMembers.includes(user.id)}
                        onChange={() => toggleMember(user.id)}
                        style={{ marginRight: '12px' }}
                      />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '500' }}>{user.name}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>
                          {user.role} • {user.skills.slice(0, 3).join(', ')}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
                <small style={{ color: '#6b7280' }}>
                  Selected: {selectedMembers.length} members
                </small>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn"
              disabled={isLoading || (formationType === 'manual' && (selectedMembers.length === 0 || !teamName))}
            >
              {isLoading ? (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div className="loading-spinner" style={{ width: '16px', height: '16px', marginRight: '8px' }}></div>
                  Creating Teams...
                </div>
              ) : (
                formationType === 'auto' ? 'Generate Teams' : 'Create Team'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TeamFormationModal