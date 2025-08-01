import React, { useState } from 'react'
import { usePaymentContext } from '../services/paymentService'

function SubscriptionModal({ isOpen, onClose }) {
  const [selectedPlan, setSelectedPlan] = useState('professional')
  const [isLoading, setIsLoading] = useState(false)
  const [paid, setPaid] = useState(false)
  const { createSession } = usePaymentContext()

  if (!isOpen) return null

  const plans = {
    starter: { 
      name: 'Starter', 
      price: '$99', 
      features: ['Up to 50 participants', 'Basic team formation', 'Project submissions', 'Email support'] 
    },
    professional: { 
      name: 'Professional', 
      price: '$299', 
      features: ['Up to 200 participants', 'AI-powered team formation', 'Advanced project tracking', 'Post-event incubation', 'Priority support'] 
    },
    enterprise: { 
      name: 'Enterprise', 
      price: '$999', 
      features: ['Unlimited participants', 'Custom AI algorithms', 'Full platform access', 'Dedicated success manager', 'API integrations'] 
    }
  }

  const handleSubscribe = async () => {
    setIsLoading(true)
    try {
      await createSession(plans[selectedPlan].price)
      setPaid(true)
    } catch (error) {
      console.error('Payment failed:', error)
      alert('Payment failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (paid) {
    return (
      <div className="modal-overlay">
        <div className="modal" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
          <h2 style={{ marginBottom: '16px' }}>Welcome to HackBox {plans[selectedPlan].name}!</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>
            Your subscription has been activated. You now have access to all {plans[selectedPlan].name} features.
          </p>
          <button className="btn" onClick={onClose}>
            Get Started
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2 style={{ marginBottom: '20px' }}>Choose Your Subscription</h2>
        
        <div style={{ marginBottom: '24px' }}>
          {Object.entries(plans).map(([key, plan]) => (
            <label key={key} style={{ 
              display: 'block',
              padding: '16px',
              border: selectedPlan === key ? '2px solid #667eea' : '1px solid #e5e7eb',
              borderRadius: '8px',
              marginBottom: '12px',
              cursor: 'pointer',
              background: selectedPlan === key ? '#f0f4ff' : 'white'
            }}>
              <input 
                type="radio"
                name="plan"
                value={key}
                checked={selectedPlan === key}
                onChange={(e) => setSelectedPlan(e.target.value)}
                style={{ marginRight: '12px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ margin: '0 0 8px 0' }}>{plan.name}</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {plan.features.slice(0, 2).map((feature, index) => (
                      <li key={index} style={{ fontSize: '14px', color: '#6b7280', marginBottom: '4px' }}>
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#667eea' }}>
                  {plan.price}/mo
                </div>
              </div>
            </label>
          ))}
        </div>

        <div style={{ marginBottom: '24px', padding: '16px', background: '#f9fafb', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 12px 0' }}>Selected Plan Features:</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {plans[selectedPlan].features.map((feature, index) => (
              <li key={index} style={{ 
                fontSize: '14px', 
                marginBottom: '6px',
                display: 'flex',
                alignItems: 'center'
              }}>
                <span style={{ color: '#10b981', marginRight: '8px' }}>✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button 
            className="btn"
            onClick={handleSubscribe}
            disabled={isLoading}
          >
            {isLoading ? (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div className="loading-spinner" style={{ width: '16px', height: '16px', marginRight: '8px' }}></div>
                Processing...
              </div>
            ) : (
              `Subscribe to ${plans[selectedPlan].name}`
            )}
          </button>
        </div>

        <p style={{ fontSize: '12px', color: '#6b7280', marginTop: '16px', textAlign: 'center' }}>
          Connect your wallet to complete the subscription payment
        </p>
      </div>
    </div>
  )
}

export default SubscriptionModal