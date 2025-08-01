import React, { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Rocket, Star, Calendar, Users, Award } from 'lucide-react'

function Incubation() {
  const { projects } = useApp()
  const [selectedProject, setSelectedProject] = useState(null)

  const incubationPrograms = [
    {
      id: '1',
      name: 'Innovation Accelerator',
      duration: '12 weeks',
      description: 'Comprehensive program for turning hackathon ideas into market-ready products',
      benefits: ['1:1 mentorship', 'Funding opportunities', 'Market validation', 'Technical support'],
      requirements: ['Completed hackathon project', 'Team commitment', 'Market potential assessment']
    },
    {
      id: '2',
      name: 'Tech Startup Bootcamp',
      duration: '8 weeks',
      description: 'Fast-track program focused on technical development and scaling',
      benefits: ['Technical mentorship', 'Cloud credits', 'Beta testing support', 'Demo day presentation'],
      requirements: ['Technical prototype', 'Development roadmap', 'User feedback']
    },
    {
      id: '3',
      name: 'Social Impact Initiative',
      duration: '16 weeks',
      description: 'Specialized program for projects addressing social and environmental challenges',
      benefits: ['Impact mentorship', 'NGO partnerships', 'Grant opportunities', 'Community support'],
      requirements: ['Social impact focus', 'Community validation', 'Scalability plan']
    }
  ]

  const eligibleProjects = projects.filter(project => 
    project.status === 'completed' || project.progress >= 75
  )

  return (
    <div className="container">
      <div style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '16px' }}>Post-Event Incubation</h1>
        <p style={{ color: '#6b7280', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
          Transform your hackathon ideas into real-world solutions with our comprehensive incubation programs
        </p>
      </div>

      {/* Eligible Projects */}
      {eligibleProjects.length > 0 && (
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
            <Award size={24} style={{ marginRight: '8px' }} color="#667eea" />
            Your Eligible Projects
          </h2>
          
          <div className="grid grid-3">
            {eligibleProjects.map((project) => (
              <div key={project.id} className="card" style={{ 
                border: project.progress >= 90 ? '2px solid #10b981' : '1px solid #e5e7eb',
                cursor: 'pointer' 
              }}
              onClick={() => setSelectedProject(project)}
              >
                <div style={{ marginBottom: '12px' }}>
                  <h4 style={{ marginBottom: '8px' }}>{project.name}</h4>
                  <p style={{ fontSize: '14px', color: '#6b7280' }}>{project.description}</p>
                </div>
                
                <div style={{ marginBottom: '12px' }}>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                  <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px' }}>
                    {project.progress}% complete
                  </div>
                </div>

                {project.progress >= 90 && (
                  <div style={{ 
                    background: '#d1fae5', 
                    color: '#065f46', 
                    padding: '8px', 
                    borderRadius: '6px', 
                    fontSize: '12px',
                    textAlign: 'center',
                    fontWeight: '500'
                  }}>
                    ⭐ Highly Recommended for Incubation
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Incubation Programs */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
          <Rocket size={24} style={{ marginRight: '8px' }} color="#667eea" />
          Available Programs
        </h2>
        
        <div className="grid grid-1" style={{ gridTemplateColumns: '1fr' }}>
          {incubationPrograms.map((program) => (
            <div key={program.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <h3 style={{ marginBottom: '8px' }}>{program.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#6b7280' }}>
                    <Calendar size={16} style={{ marginRight: '4px' }} />
                    <span>{program.duration}</span>
                  </div>
                </div>
                <button className="btn">Apply Now</button>
              </div>

              <p style={{ color: '#6b7280', marginBottom: '20px' }}>{program.description}</p>

              <div className="grid grid-2">
                <div>
                  <h4 style={{ marginBottom: '12px', color: '#10b981' }}>Benefits</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {program.benefits.map((benefit, index) => (
                      <li key={index} style={{ 
                        marginBottom: '6px', 
                        display: 'flex', 
                        alignItems: 'center',
                        fontSize: '14px'
                      }}>
                        <Star size={14} color="#10b981" style={{ marginRight: '8px' }} />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 style={{ marginBottom: '12px', color: '#f59e0b' }}>Requirements</h4>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {program.requirements.map((requirement, index) => (
                      <li key={index} style={{ 
                        marginBottom: '6px',
                        fontSize: '14px',
                        color: '#6b7280'
                      }}>
                        • {requirement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="card" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>Success Stories</h2>
        <div className="grid grid-3">
          <div style={{ padding: '20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>🚀</div>
            <h3>EcoTrack</h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              From hackathon idea to $2M Series A funding in 18 months
            </p>
          </div>
          
          <div style={{ padding: '20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>💡</div>
            <h3>SmartOffice</h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              Now deployed across 50+ corporate offices worldwide
            </p>
          </div>
          
          <div style={{ padding: '20px' }}>
            <div style={{ fontSize: '48px', marginBottom: '8px' }}>🌟</div>
            <h3>HealthBridge</h3>
            <p style={{ color: '#6b7280', fontSize: '14px' }}>
              Winner of Global Innovation Award 2024
            </p>
          </div>
        </div>
      </div>

      {/* Project Selection Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2 style={{ marginBottom: '16px' }}>Apply for Incubation</h2>
            <div style={{ marginBottom: '20px' }}>
              <h3>{selectedProject.name}</h3>
              <p style={{ color: '#6b7280' }}>{selectedProject.description}</p>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label className="form-label">Select Program</label>
              <select className="form-input">
                {incubationPrograms.map(program => (
                  <option key={program.id} value={program.id}>{program.name}</option>
                ))}
              </select>
            </div>
            
            <div style={{ marginBottom: '20px' }}>
              <label className="form-label">Why should your project be selected?</label>
              <textarea 
                className="form-input" 
                rows={4} 
                placeholder="Describe the impact and potential of your project..."
              />
            </div>
            
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn">Submit Application</button>
              <button 
                className="btn btn-secondary" 
                onClick={() => setSelectedProject(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Incubation