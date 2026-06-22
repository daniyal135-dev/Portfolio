import './Skills.css'

const categories = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', icon: '🐍', level: 95 },
      { name: 'JavaScript', icon: '⚡', level: 85 },
      { name: 'HTML5 / CSS3', icon: '🎨', level: 90 },
      { name: 'SQL', icon: '🗃️', level: 85 },
    ],
  },
  {
    title: 'AI / ML Frameworks',
    skills: [
      { name: 'PyTorch', icon: '🔥', level: 88 },
      { name: 'TensorFlow', icon: '🧠', level: 85 },
      { name: 'Scikit-learn', icon: '🔬', level: 90 },
      { name: 'Computer Vision / NLP', icon: '👁️', level: 88 },
    ],
  },
  {
    title: 'Web & Backend',
    skills: [
      { name: 'Django', icon: '🌐', level: 85 },
      { name: 'Flask', icon: '⚗️', level: 92 },
      { name: 'React.js', icon: '⚛️', level: 85 },
      { name: 'Next.js', icon: '▲', level: 82 },
    ],
  },
  {
    title: 'Databases & DevOps',
    skills: [
      { name: 'PostgreSQL', icon: '🐘', level: 88 },
      { name: 'MongoDB / MySQL', icon: '🗄️', level: 80 },
      { name: 'Docker', icon: '🐳', level: 82 },
      { name: 'Git / Linux', icon: '🌱', level: 88 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="section-head reveal-up">
          <h2 className="section-title grad-pink">Technical Skills</h2>
          <p className="section-desc">Technologies and tools I use to build intelligent systems</p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <div
              key={cat.title}
              className="skill-card reveal-up"
              style={{ '--i': i } as React.CSSProperties}
            >
              <h3>{cat.title}</h3>
              <div className="skill-list">
                {cat.skills.map((s, j) => (
                  <div
                    key={s.name}
                    className="skill-row reveal-up"
                    style={{ '--i': j + 1 } as React.CSSProperties}
                  >
                    <div className="skill-meta">
                      <span className="skill-icon">{s.icon}</span>
                      <span className="skill-name">{s.name}</span>
                      <span className="skill-pct">{s.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-fill"
                        style={{ '--w': `${s.level}%` } as React.CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="expertise-box reveal-up" style={{ '--i': 1 } as React.CSSProperties}>
          <h3 className="expertise-title">Professional Expertise</h3>
          <p className="expertise-desc">
            With hands-on experience in AI and full-stack development, I bring comprehensive
            knowledge in machine learning, Python ecosystems, and scalable web application deployment.
          </p>
          <div className="expertise-stats">
            <div className="expertise-stat">
              <span className="stat-num">2+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="expertise-stat">
              <span className="stat-num">4+</span>
              <span className="stat-label">Projects Completed</span>
            </div>
            <div className="expertise-stat">
              <span className="stat-num">3</span>
              <span className="stat-label">Certifications</span>
            </div>
            <div className="expertise-stat">
              <span className="stat-num">4</span>
              <span className="stat-label">Skill Categories</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
