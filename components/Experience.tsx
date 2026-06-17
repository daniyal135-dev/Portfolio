import './Experience.css'

const experiences = [
  {
    title: 'AI Application Developer Intern',
    company: 'Robx.AI',
    period: 'Jan 2025 – Mar 2025 · Remote',
    description:
      'Built an AI-powered chatbot for automated responses, implemented YOLOv8 real-time object detection, developed an AI presentation generator, and improved background-removal workflows with clean data preprocessing pipelines.',
    tags: ['Python', 'YOLOv8', 'NLP', 'OpenAI', 'Data Cleaning'],
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
  },
  {
    title: 'AI & Full-Stack Developer Intern',
    company: 'Ksoft',
    period: 'Oct 2024 – Jan 2025 · Islamabad',
    description:
      'Developed a full-stack LAN Messenger with Flask, PostgreSQL, and Docker. Built YOLO license-plate detection on a custom dataset, MobileNetV2/VGG16 classification APIs, and an ML recommendation system integrated with Flask & PostgreSQL.',
    tags: ['Flask', 'PostgreSQL', 'Docker', 'YOLO', 'REST API'],
    icon: '💼',
    gradient: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="section-head reveal-up">
          <h2 className="section-title grad-cyan">Experience Timeline</h2>
          <p className="section-desc">My journey in AI engineering and full-stack development</p>
        </div>

        <div className="timeline">
          <div className="timeline-line" />
          {experiences.map((exp, i) => (
            <div
              key={exp.title}
              className={`tl-item reveal-up ${i % 2 === 0 ? 'left' : 'right'}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className="tl-dot" />
              <div className="tl-card">
                <div className="tl-head">
                  <span className="tl-icon" style={{ background: exp.gradient }}>{exp.icon}</span>
                  <div>
                    <h3>{exp.title}</h3>
                    <p className="tl-company">{exp.company}</p>
                  </div>
                </div>
                <span className="tl-period">{exp.period}</span>
                <p className="tl-desc">{exp.description}</p>
                <div className="tl-tags">
                  {exp.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
