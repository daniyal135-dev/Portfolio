import './About.css'

const features = [
  {
    label: 'Fluent in code',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M8 9l-4 3 4 3M16 9l4 3-4 3M14 6l-4 12" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Powered by AI',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="4" y="7" width="14" height="11" rx="2" />
        <path d="M18 10h2a2 2 0 012 2v1a2 2 0 01-2 2h-2M8 7V4M14 7V4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Loves Deep Learning',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 21s-7-4.5-7-10a4 4 0 017-2.6A4 4 0 0119 11c0 5.5-7 10-7 10z" strokeLinejoin="round" />
      </svg>
    ),
  },
]

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-grid">
        <div className="about-photo-col reveal-up">
          <div className="orbit">
            <div className="orbit-ring" />
            <div className="orbit-photo">
              <img src="/pic.jpeg" alt="Muhammad Danyal" className="orbit-img" />
            </div>
          </div>
        </div>

        <div className="about-content">
          <h2
            className="section-title grad-purple about-title reveal-up"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            About Me
          </h2>
          <h3 className="about-heading reveal-up" style={{ '--i': 2 } as React.CSSProperties}>
            AI &amp; Full-Stack Web Developer passionate about building intelligent systems
          </h3>
          <p className="reveal-up" style={{ '--i': 3 } as React.CSSProperties}>
            I build intelligent web applications using Python, Django, Flask, React, and
            Next.js. My work bridges complex machine learning models with scalable,
            production-ready web architectures — spanning NLP, computer vision, and deep
            learning deployment.
          </p>
          <p className="reveal-up" style={{ '--i': 4 } as React.CSSProperties}>
            With hands-on experience at <strong>Ksoft</strong> and <strong>Robx.AI</strong>,
            I&apos;ve built LAN messengers, YOLO detection systems, recommendation engines,
            and AI chatbots. I&apos;m passionate about creating real-world products through
            full-stack development, model deployment, and cloud-ready applications.
          </p>

          <div className="about-features reveal-up" style={{ '--i': 5 } as React.CSSProperties}>
            {features.map((f) => (
              <div key={f.label} className="about-feature">
                <span className="feature-icon">{f.icon}</span>
                <span>{f.label}</span>
              </div>
            ))}
          </div>

          <blockquote
            className="about-quote reveal-up"
            style={{ '--i': 6 } as React.CSSProperties}
          >
            &ldquo;Engineering the future with AI — one model and one API at a time.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}
