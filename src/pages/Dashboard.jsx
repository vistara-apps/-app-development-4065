import React from 'react'
import { useApp } from '../context/AppContext'
import { Calendar, Users, Folder, Trophy } from 'lucide-react'

function Dashboard() {
  const { user, teams, projects, tasks } = useApp()

  if (!user) {
    return (
      <div className="container">
        <div className="card" style={{ textAlign: 'center' }}>
          <h2>Please complete your registration to access the dashboard</h2>
        </div>
      </div>
    )
  }

  const userTasks = tasks.filter(task => task.assignee === user.id)
  const completedTasks = userTasks.filter(task => task.completed)
  const progressPercentage = userTasks.length > 0 ? (completedTasks.length / userTasks.length) * 100 : 0

  return (
    <div className="container">
      <div style={{ marginBottom: '30px' }}>
        <h1>Welcome back, {user.name}!</h1>
        <p style={{ color: '#6b7280' }}>Here's your hackathon overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-2" style={{ marginBottom: '30px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '32px', margin: '0', color: '#667eea' }}>{teams.length}</h3>
              <p style={{ margin: '0', color: '#6b7280' }}>Active Teams</p>
            </div>
            <Users size={48} color="#667eea" />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '32px', margin: '0', color: '#10b981' }}>{projects.length}</h3>
              <p style={{ margin: '0', color: '#6b7280' }}>Total Projects</p>
            </div>
            <Folder size={48} color="#10b981" />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '32px', margin: '0', color: '#f59e0b' }}>{userTasks.length}</h3>
              <p style={{ margin: '0', color: '#6b7280' }}>Your Tasks</p>
            </div>
            <Calendar size={48} color="#f59e0b" />
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '32px', margin: '0', color: '#ef4444' }}>{Math.round(progressPercentage)}%</h3>
              <p style={{ margin: '0', color: '#6b7280' }}>Completion Rate</p>
            </div>
            <Trophy size={48} color="#ef4444" />
          </div>
        </div>
      </div>

      <div className="grid grid-2">
        {/* Recent Tasks */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Your Recent Tasks</h3>
          {userTasks.length === 0 ? (
            <p style={{ color: '#6b7280' }}>No tasks assigned yet</p>
          ) : (
            userTasks.slice(0, 5).map(task => (
              <div key={task.id} style={{ 
                padding: '12px', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px', 
                marginBottom: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <h4 style={{ margin: '0 0 4px 0' }}>{task.name}</h4>
                  <p style={{ margin: '0', fontSize: '14px', color: '#6b7280' }}>
                    Due: {task.dueDate.toLocaleDateString()}
                  </p>
                </div>
                <span className={`status-badge ${task.completed ? 'status-active' : 'status-pending'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Active Projects */}
        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>Active Projects</h3>
          {projects.length === 0 ? (
            <p style={{ color: '#6b7280' }}>No active projects</p>
          ) : (
            projects.map(project => (
              <div key={project.id} style={{ 
                padding: '12px', 
                border: '1px solid #e5e7eb', 
                borderRadius: '8px', 
                marginBottom: '12px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <h4 style={{ margin: '0' }}>{project.name}</h4>
                  <span className={`status-badge status-${project.status}`}>
                    {project.status}
                  </span>
                </div>
                <p style={{ margin: '0 0 8px 0', fontSize: '14px', color: '#6b7280' }}>
                  {project.description}
                </p>
                <div style={{ marginBottom: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6b7280' }}>
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard