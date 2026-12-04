import { useState } from 'react'
import './App.css'

const features = [
  { icon: '⚡', title: 'Lightning Fast', text: 'Brew your workflow in seconds with zero setup and instant results.' },
  { icon: '🔒', title: 'Secure by Default', text: 'Your data stays encrypted at rest and in transit, always.' },
  { icon: '📈', title: 'Scales With You', text: 'From side project to enterprise, Nimbus grows alongside your team.' },
]

const plans = [
  { name: 'Starter', price: 0, perks: ['1 project', 'Community support', 'Basic analytics'] },
  { name: 'Pro', price: 19, perks: ['Unlimited projects', 'Priority support', 'Advanced analytics'], featured: true },
  { name: 'Team', price: 49, perks: ['Everything in Pro', 'SSO & roles', 'Dedicated manager'] },
]

export default function App() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.includes('@')) setSubmitted(true)
  }

  return (
    <div className="page">
      <nav className="nav" data-testid="navbar">
        <span className="logo">☁️ Nimbus</span>
        <div className="links">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#signup" className="btn btn-small">Get Started</a>
        </div>
      </nav>

      <header className="hero" data-testid="hero">
        <h1>Ship ideas faster with <span>Nimbus</span></h1>
        <p>The all-in-one platform to plan, build, and launch — without the headaches.</p>
        <div className="hero-actions">
          <a href="#signup" className="btn" data-testid="hero-cta">Start Free Trial</a>
          <a href="#features" className="btn btn-outline">Learn More</a>
        </div>
      </header>

      <section id="features" className="section">
        <h2>Why teams love us</h2>
        <div className="grid">
          {features.map((f) => (
            <div className="card" key={f.title} data-testid="feature-card">
              <div className="icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="section alt">
        <h2>Simple pricing for everyone</h2>
        <div className="grid">
          {plans.map((p) => (
            <div className={`card plan ${p.featured ? 'featured' : ''}`} key={p.name} data-testid="pricing-card">
              <h3>{p.name}</h3>
              <div className="price">${p.price}<small>/mo</small></div>
              <ul>{p.perks.map((perk) => <li key={perk}>✓ {perk}</li>)}</ul>
              <a href="#signup" className="btn">Choose {p.name}</a>
            </div>
          ))}
        </div>
      </section>

      <section id="signup" className="section">
        <h2>Join the waitlist</h2>
        {submitted ? (
          <p className="success" data-testid="signup-success">🎉 Thanks! We'll be in touch at {email}.</p>
        ) : (
          <form className="signup" onSubmit={handleSubmit} data-testid="signup-form">
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-testid="email-input"
            />
            <button className="btn" type="submit" data-testid="submit-btn">Sign Up</button>
          </form>
        )}
      </section>

      <footer className="footer">© {new Date().getFullYear()} Nimbus Inc. All rights reserved.</footer>
    </div>
  )
}
