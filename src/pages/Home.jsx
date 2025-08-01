import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAccount } from 'wagmi'
import { Users, Target, Award, Rocket } from 'lucide-react'
import RegistrationModal from '../components/RegistrationModal'
import SubscriptionModal from '../components/SubscriptionModal'
import { useApp } from '../context/AppContext'

function Home() {
  const navigate = useNavigate()
  const { isConnected } = useAccount()
  const { user } = useApp()
  const [showRegistration, setShowRegistration] = useState(false)
  const [showSubscription, setShowSubscription] = useState(false)

  const handleGetStarted = () => {
    if (!isConnected) {
      alert('Please connect your wallet first')
      return
    }
    
    if (user) {
      navigate('/dashboard')
    } else {
      setShowRegistration(true)
    }
  }

  const handleSubscription = () => {
    setShowSubscription(true)
  }

  return (
    <div className="container">
      {/* Hero Section */}
      <div className="card" style={{ textAlign: 'center', marginTop: '40px', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '20px', color: '#1f2937' }}>
          Streamline Corporate Hackathons
        </h1>
        <p style={{ fontSize: '20px', color: '#6b7280', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
          From registration to implementation - HackBox automates team formation, manages submissions, and provides post-event support.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn" onClick={handleGetStarted}>
            Get Started
          </button>
          <button className="btn btn-secondary" onClick={handleSubscription}>
            View Pricing
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-2" style={{ marginBottom: '60px' }}>
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Users size={24} color="#667eea" style={{ marginRight: '12px' }} />
            <h3>Automated Team Formation</h3>
          </div>
          <p>AI-powered algorithms analyze participant skills and preferences to create balanced, cross-functional teams automatically.</p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Target size={24} color="#667eea" style={{ marginRight: '12px' }} />
            <h3>Project Tracking</h3>
          </div>
          <p>Centralized platform for project submissions, progress tracking, and real-time feedback from organizers and mentors.</p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Rocket size={24} color="#667eea" style={{ marginRight: '12px' }} />
            <h3>Post-Event Incubation</h3>
          </div>
          <p>Guidance, resources, and networking opportunities to help develop promising hackathon ideas into real solutions.</p>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '16px' }}>
            <Award size={24} color="#667eea" style={{ marginRight: '12px' }} />
            <h3>Participant Engagement</h3>
          </div>
          <p>Gamification and virtual events keep hackers motivated and engaged long after the main event concludes.</p>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="card" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>Choose Your Plan</h2>
        <div className="grid grid-3">
          <div className="card">
            <h3>Starter</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#667eea', margin: '16px 0' }}>$99/mo</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
              <li>✓ Up to 50 participants</li>
              <li>✓ Basic team formation</li>
              <li>✓ Project submissions</li>
              <li>✓ Email support</li>
            </ul>
            <button className="btn" style={{ width: '100%', marginTop: '20px' }} onClick={handleSubscription}>
              Get Started
            </button>
          </div>

          <div className="card" style={{ border: '2px solid #667eea' }}>
            <h3>Professional</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#667eea', margin: '16px 0' }}>$299/mo</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
              <li>✓ Up to 200 participants</li>
              <li>✓ AI-powered team formation</li>
              <li>✓ Advanced project tracking</li>
              <li>✓ Post-event incubation</li>
              <li>✓ Priority support</li>
            </ul>
            <button className="btn" style={{ width: '100%', marginTop: '20px' }} onClick={handleSubscription}>
              Most Popular
            </button>
          </div>

          <div className="card">
            <h3>Enterprise</h3>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: '#667eea', margin: '16px 0' }}>$999/mo</div>
            <ul style={{ listStyle: 'none', padding: 0, textAlign: 'left' }}>
              <li>✓ Unlimited participants</li>
              <li>✓ Custom AI algorithms</li>
              <li>✓ Full platform access</li>
              <li>✓ Dedicated success manager</li>
              <li>✓ API integrations</li>
            </ul>
            <button className="btn" style={{ width: '100%', marginTop: '20px' }} onClick={handleSubscription}>
              Contact Sales
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showRegistration && (
        <RegistrationModal 
          isOpen={showRegistration} 
          onClose={() => setShowRegistration(false)} 
        />
      )}
      
      {showSubscription && (
        <SubscriptionModal 
          isOpen={showSubscription} 
          onClose={() => setShowSubscription(false)} 
        />
      )}
    </div>
  )
}

export default Home