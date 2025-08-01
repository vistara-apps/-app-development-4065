import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useApp } from '../context/AppContext'

function Header() {
  const location = useLocation()
  const { user } = useApp()

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            HackBox
          </Link>
          
          <nav className="nav">
            {user && (
              <>
                <Link 
                  to="/dashboard" 
                  className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                >
                  Dashboard
                </Link>
                <Link 
                  to="/teams" 
                  className={`nav-link ${location.pathname === '/teams' ? 'active' : ''}`}
                >
                  Teams
                </Link>
                <Link 
                  to="/projects" 
                  className={`nav-link ${location.pathname === '/projects' ? 'active' : ''}`}
                >
                  Projects
                </Link>
                <Link 
                  to="/incubation" 
                  className={`nav-link ${location.pathname === '/incubation' ? 'active' : ''}`}
                >
                  Incubation
                </Link>
                <Link 
                  to="/profile" 
                  className={`nav-link ${location.pathname === '/profile' ? 'active' : ''}`}
                >
                  Profile
                </Link>
              </>
            )}
            <ConnectButton />
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header