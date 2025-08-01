import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Folder, Plus, Calendar, TrendingUp } from 'lucide-react'
import ProjectSubmissionModal from '../components/ProjectSubmissionModal'

function Projects() {
  const { projects, teams, users } = useApp()
  const [showSubmission, setShowSubmission] = useState(false)

  const getTeamById = (teamId) => {
    return teams.find(t => t.id === teamId)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981'
      case 'completed': return '#3730a3'
      case 'pending': return '#f59e0b'
      default: return '#6b7280'
    }
  }

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1>Projects</h1>
          <p style={{ color: '#6b7280' }}>Track and manage hackathon project submissions</p>
        </div>
        <button 
          className="btn"
          onClick={() => setShowSubmission(true)}
        >
          <Plus size={20} style={{ marginRight: '8px' }} />
          Submit Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '60px' }}>
          <Folder size={64} color="#6b7280" style={{ marginBottom: '20px' }} />
          <h3 style={{ marginBottom: '12px' }}>No projects submitted yet</h3>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>
            Submit your first hackathon project to get started
          </p>
          <button 
            className="btn"
            onClick={() => setShowSubmission(true)}
          >
            Submit Your Project
          </button>
        </div>
      ) : (
        <div className="grid grid-2">
          {projects.map((project) => {
            const team = getTeamById(project.teamId)
            
            return (
              <div key={project.id} className="card">
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center' }}>
                      <Folder size={20} style={{ marginRight: '8px' }} />
                      {project.name}
                    </h3>
                    <span 
                      className="status-badge"
                      style={{ 
                        background: getStatusColor(project.status) + '20',
                        color: getStatusColor(project.status)
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                  <p style={{ color: '#6b7280', margin: '0' }}>{project.description}</p>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
                    <Calendar size={16} style={{ marginRight: '8px' }} color="#6b7280" />
                    <span style={{ fontSize: '14px', color: '#6b7280' }}>
                      Submitted: {project.submissionDate.toLocaleDateString()}
                    </span>
                  </div>
                  {team && (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <span style={{ fontSize: '14px', color: '#6b7280', marginRight: '8px' }}>Team:</span>
                      <span style={{ fontSize: '14px', fontWeight: '500' }}>{team.name}</span>
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <TrendingUp size={16} style={{ marginRight: '8px' }} color="#6b7280" />
                      <span style={{ fontSize: '14px', color: '#6b7280' }}>Progress</span>
                    </div>
                    <span style={{ fontSize: '14px', fontWeight: '500' }}>{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>

                <div style={{ 
                  padding: '12px', 
                  background: '#f9fafb', 
                  borderRadius: '8px',
                  border: '1px solid #e5e7eb'
                }}>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>NEXT STEPS</div>
                  <div style={{ fontSize: '14px' }}>
                    {project.status === 'pending' && 'Waiting for review and feedback'}
                    {project.status === 'active' && 'Continue development and testing'}
                    {project.status === 'completed' && 'Ready for incubation program'}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {showSubmission && (
        <ProjectSubmissionModal 
          isOpen={showSubmission}
          onClose={() => setShowSubmission(false)}
        />
      )}
    </div>
  )
}

export default Projects