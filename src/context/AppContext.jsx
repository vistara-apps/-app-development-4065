import React, { createContext, useContext, useState, useEffect } from 'react'
import { useWalletClient } from 'wagmi'
import { generateTeams } from '../services/aiService'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const { data: walletClient } = useWalletClient()
  const [user, setUser] = useState(null)
  const [users, setUsers] = useState([])
  const [teams, setTeams] = useState([])
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  // Mock user data on wallet connection
  useEffect(() => {
    if (walletClient && walletClient.account && !user) {
      const mockUser = {
        id: '1',
        name: 'Alex Johnson',
        email: 'alex.johnson@company.com',
        role: 'Full-Stack Developer',
        skills: ['React', 'Node.js', 'Python', 'AI/ML'],
        walletAddress: walletClient.account.address
      }
      setUser(mockUser)
      
      // Add mock users
      const mockUsers = [
        mockUser,
        {
          id: '2',
          name: 'Sarah Chen',
          email: 'sarah.chen@company.com',
          role: 'UX Designer',
          skills: ['Figma', 'Design Thinking', 'Prototyping', 'User Research']
        },
        {
          id: '3',
          name: 'Mike Rodriguez',
          email: 'mike.rodriguez@company.com',
          role: 'Data Scientist',
          skills: ['Python', 'Machine Learning', 'Statistics', 'TensorFlow']
        },
        {
          id: '4',
          name: 'Emily Davis',
          email: 'emily.davis@company.com',
          role: 'Product Manager',
          skills: ['Strategy', 'Analytics', 'Market Research', 'Agile']
        },
        {
          id: '5',
          name: 'Tom Wilson',
          email: 'tom.wilson@company.com',
          role: 'Backend Developer',
          skills: ['Java', 'Spring Boot', 'PostgreSQL', 'AWS']
        },
        {
          id: '6',
          name: 'Lisa Zhang',
          email: 'lisa.zhang@company.com',
          role: 'DevOps Engineer',
          skills: ['Docker', 'Kubernetes', 'CI/CD', 'AWS']
        }
      ]
      setUsers(mockUsers)

      // Mock projects
      const mockProjects = [
        {
          id: '1',
          name: 'EcoTrack',
          description: 'AI-powered sustainability tracking for corporate offices',
          status: 'active',
          teamId: '1',
          submissionDate: new Date('2024-01-15'),
          progress: 75
        },
        {
          id: '2',
          name: 'VirtualMentor',
          description: 'Virtual reality platform for employee mentorship',
          status: 'pending',
          teamId: '2',
          submissionDate: new Date('2024-01-16'),
          progress: 45
        }
      ]
      setProjects(mockProjects)

      // Mock tasks
      const mockTasks = [
        {
          id: '1',
          name: 'Complete user research',
          description: 'Conduct interviews with 10 target users',
          assignee: mockUser.id,
          dueDate: new Date('2024-01-20'),
          projectId: '1',
          completed: false
        },
        {
          id: '2',
          name: 'Implement machine learning model',
          description: 'Build and train the sustainability prediction model',
          assignee: '3',
          dueDate: new Date('2024-01-22'),
          projectId: '1',
          completed: true
        }
      ]
      setTasks(mockTasks)
    }
  }, [walletClient, user])

  const registerUser = (userData) => {
    const newUser = {
      id: Date.now().toString(),
      ...userData
    }
    setUsers(prev => [...prev, newUser])
    setUser(newUser)
    return newUser
  }

  const createTeam = async (teamData) => {
    setIsLoading(true)
    try {
      let newTeams
      
      if (teamData.autoGenerate) {
        // Use AI to generate teams
        newTeams = await generateTeams(users, teamData.teamCount)
      } else {
        // Manual team creation
        const newTeam = {
          id: Date.now().toString(),
          name: teamData.name,
          members: teamData.members,
          project: null
        }
        newTeams = [newTeam]
      }
      
      setTeams(prev => [...prev, ...newTeams])
      return newTeams
    } catch (error) {
      console.error('Error creating teams:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const submitProject = (projectData) => {
    const newProject = {
      id: Date.now().toString(),
      ...projectData,
      status: 'pending',
      submissionDate: new Date(),
      progress: 0
    }
    setProjects(prev => [...prev, newProject])
    return newProject
  }

  const createTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      completed: false
    }
    setTasks(prev => [...prev, newTask])
    return newTask
  }

  const updateTask = (taskId, updates) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ))
  }

  const updateProject = (projectId, updates) => {
    setProjects(prev => prev.map(project => 
      project.id === projectId ? { ...project, ...updates } : project
    ))
  }

  const value = {
    user,
    users,
    teams,
    projects,
    tasks,
    isLoading,
    registerUser,
    createTeam,
    submitProject,
    createTask,
    updateTask,
    updateProject
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}