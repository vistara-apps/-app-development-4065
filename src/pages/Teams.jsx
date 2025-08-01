import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Users, Plus, Bot, ChevronRight } from 'lucide-react'
import TeamFormationModal from '../components/TeamFormationModal'

function Teams() {
  const { user, teams, users } = useApp()
  const [showFormation, setShowFormation] = useState(false)

  const getUserById = (userId) => {
    return users.find(u => u.id === userId)
  }

  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1>Teams</h1>
          <p style={{ color: '#6b7280' }}>Manage and view your hackathon teams</p>
        </div>
        <button 
          className="btn"
          onClick={() => setShowFormation(true)}
        >
          <Plus size={20} style={{ marginRight: '8px' }} />
          Form Teams
        </button>
      </div>

      {teams.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <Bot size={64} color="#6b7280" style={{ marginBottom: '20px' }} />
          <h3 style={{ marginBottom: '12px' }}>No teams formed yet</h3>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>
            Use our AI-powered team formation to create balanced teams automatically
          </p>
          <button 
            className="btn"
            onClick={() => setShowFormation(true)}
          >
            Form Teams with AI
          </button>
        </div>
      ) : (
        <div className="grid grid-2">
          {teams.map((team) => (
            <div key={team.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ display: 'flex', alignItems: 'center' }}>
                  <Users size={20} style={{ marginRight: '8px' }} />
                  {team.name}
                </h3>
                <ChevronRight size={20} color="#6b7280" />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ marginBottom: '8px', fontSize: '14px', color: '#6b7280' }}>MEMBERS ({team.members.length})</h4>
                {team.members.map((memberId) => {
                  const member = getUserById(memberId)
                  if (!member) return null
                  
                  return (
                    <div key={memberId} className="team-member">
                      <div className="member-avatar">
                        {getInitials(member.name)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '500' }}>{member.name}</div>
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>{member.role}</div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div style={{ marginBottom: '16px' }}>
                <h4 style={{ marginBottom: '8px', fontSize: '14px', color: '#6b7280' }}>SKILLS</h4>
                <div>
                  {team.members.reduce((allSkills, memberId) => {
                    const member = getUserById(memberId)
                    return member ? [...allSkills, ...member.skills] : allSkills
                  }, [])
                  .filter((skill, index, arr) => arr.indexOf(skill) === index)
                  .slice(0, 6)
                  .map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {team.project ? (
                <div style={{ 
                  padding: '12px', 
                  background: '#f9fafb', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb' 
                }}>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>PROJECT</div>
                  <div style={{ fontWeight: '500' }}>{team.project}</div>
                </div>
              ) : (
                <div style={{ 
                  padding: '12px', 
                  background: '#fef3c7', 
                  borderRadius: '8px',
                  border: '1px solid #fbbf24',
                  textAlign: 'center',
                  color: '#92400e'
                }}>
                  No project assigned
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showFormation && (
        <TeamFormationModal 
          isOpen={showFormation}
          onClose={() => setShowFormation(false)}
        />
      )}
    </div>
  )
}

export default Teams