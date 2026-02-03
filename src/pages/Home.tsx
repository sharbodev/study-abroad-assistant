import { Link } from 'react-router-dom'
import './Home.css'

const features = [
  {
    path: '/scholarships',
    icon: '💰',
    title: 'Scholarships',
    description: 'Find full-ride and need-based scholarships. Many students study abroad for free—you can too.',
  },
  {
    path: '/colleges',
    icon: '🏫',
    title: 'College Research',
    description: 'Discover universities that offer generous financial aid to international students.',
  },
  {
    path: '/test-prep',
    icon: '📚',
    title: 'SAT & IELTS Prep',
    description: 'Free resources and tips to ace your standardized tests.',
  },
  {
    path: '/css-profile',
    icon: '📋',
    title: 'CSS Profile Guide',
    description: 'Step-by-step help for the financial aid application used by many US colleges.',
  },
  {
    path: '/essays',
    icon: '✍️',
    title: 'Essay Helper',
    description: 'Write compelling personal statements and application essays.',
  },
  {
    path: '/time-management',
    icon: '⏰',
    title: 'Time Management',
    description: 'Stay on track with deadlines and your application timeline.',
  },
  {
    path: '/mental-health',
    icon: '💚',
    title: 'Mental Health',
    description: 'Support for the stress and anxiety that come with applying abroad.',
  },
]

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-blob hero-blob-1" />
          <div className="hero-blob hero-blob-2" />
          <div className="hero-blob hero-blob-3" />
        </div>
        <h1 className="hero-title animate-fade-up">
          Study Abroad <span className="highlight">Without Breaking the Bank</span>
        </h1>
        <p className="hero-subtitle animate-fade-up animate-delay-1">
          Many students from small towns think studying abroad is only for the rich. It's not.
          Thousands of full scholarships exist—you just need to know where to look.
          We're here to help you find them.
        </p>
        <div className="hero-actions animate-fade-up animate-delay-2">
          <Link to="/scholarships" className="btn btn-primary btn-lg btn-glow">
            Find Scholarships →
          </Link>
          <Link to="/colleges" className="btn btn-outline btn-lg">
            Explore Colleges
          </Link>
        </div>
      </section>

      <section className="features">
        <h2 className="section-title animate-fade-up">Everything You Need in One Place</h2>
        <p className="section-subtitle animate-fade-up">
          From test prep to essay writing to mental health—we've got you covered.
        </p>
        <div className="feature-grid">
          {features.map((feature, i) => (
            <Link
              key={feature.path}
              to={feature.path}
              className={`feature-card card animate-fade-up`}
              style={{ animationDelay: `${0.1 * i}s` }}
            >
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
              <span className="feature-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-card animate-fade-up">
          <h2>Ready to start your journey?</h2>
          <p>Pick a tool above and take the first step. Your dream school is closer than you think.</p>
          <div className="cta-sparkles">✨</div>
        </div>
      </section>
    </div>
  )
}
