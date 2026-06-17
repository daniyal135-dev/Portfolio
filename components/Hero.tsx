import './Hero.css'

const icons = [
  {
    label: 'AI',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M9 3a3 3 0 00-3 3 3 3 0 00-1 5.83A3 3 0 006 17a3 3 0 003 3 2 2 0 002-2V5a2 2 0 00-2-2z" />
        <path d="M15 3a3 3 0 013 3 3 3 0 011 5.83A3 3 0 0118 17a3 3 0 01-3 3 2 2 0 01-2-2V5a2 2 0 012-2z" />
      </svg>
    ),
  },
  {
    label: 'ML',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M4 9h16M9 4v16" />
        <circle cx="6.5" cy="6.5" r="0.6" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Speed',
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M13 2L4.5 13.5H11l-1 8.5 9-12.5H12l1-7.5z" strokeLinejoin="round" />
      </svg>
    ),
  },
]

const NAME = 'MUHAMMAD DANYAL'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <h1 className="hero-name">
          {NAME.split('').map((ch, i) =>
            ch === ' ' ? (
              <span key={i} className="hero-space">&nbsp;</span>
            ) : (
              <span
                key={i}
                className="hero-letter-wrap reveal"
                style={{ animationDelay: `${0.3 + i * 0.09}s` }}
              >
                <span className="hero-letter">{ch}</span>
              </span>
            )
          )}
        </h1>

        <h2 className="hero-welcome reveal" style={{ animationDelay: '1.9s' }}>
          Welcome to My Portfolio
        </h2>
        <p className="hero-sub reveal" style={{ animationDelay: '2.3s' }}>
          Exploring AI, ML &amp; Full-Stack Development
        </p>

        <div className="hero-icons reveal" style={{ animationDelay: '2.7s' }}>
          {icons.map((item) => (
            <span key={item.label} className="hero-icon" title={item.label}>
              <span className="hero-icon-inner">{item.svg}</span>
            </span>
          ))}
        </div>

        <p className="hero-role reveal" style={{ animationDelay: '3.1s' }}>
          AI &amp; Full-Stack Web Developer
        </p>
        <p className="hero-tagline reveal" style={{ animationDelay: '3.4s' }}>
          Building Intelligent Systems &nbsp;&bull;&nbsp; Python &nbsp;&bull;&nbsp; NLP &nbsp;&bull;&nbsp; Deep Learning
        </p>

        <div className="hero-actions reveal" style={{ animationDelay: '3.7s' }}>
          <a href="#projects" className="btn btn-primary">View Projects</a>
          <a href="#contact" className="btn btn-outline">Let&apos;s Connect</a>
        </div>
      </div>
    </section>
  )
}
