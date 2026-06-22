import './Certifications.css'

const items = [
  {
    title: 'Python for Data Science',
    org: 'CognitiveClass.ai · IBM Developer Skills Network',
    period: '2024',
    desc: 'Data wrangling, cleaning, exploratory data analysis, and visualization using pandas, NumPy, and Matplotlib.',
    icon: '🐍',
    verifyUrl: 'https://drive.google.com/file/d/1eb3F0TsPJEIXeo5ZKKBC8D7znJ7rMCFh/view',
  },
  {
    title: 'Data Analysis with Python',
    org: 'CognitiveClass.ai · IBM Developer Skills Network',
    period: '2024',
    desc: 'Data preprocessing, statistical analysis, and predictive modeling with scikit-learn, Matplotlib, and Seaborn.',
    icon: '📊',
    verifyUrl: 'https://drive.google.com/file/d/17vSQENr7e7nwl0oJZvEhD_GvVbHd513P/view',
  },
  {
    title: 'CCNA',
    org: 'Construction Technology Training Institute',
    period: '2022',
    desc: 'Routing & Switching, Subnetting, VLANs, NAT, ACLs, WAN, IP Addressing, and Network Security.',
    icon: '🌐',
    verifyUrl: 'https://www.credly.com/users/mohammad-daniyal-sher/badges/credly',
  },
]

const education = [
  {
    degree: 'B.S. Artificial Intelligence',
    school: 'PMAS Arid Agriculture University',
    period: '2022 – 2026',
  },
  {
    degree: 'DAE ICT',
    school: 'Construction Technology Training Institute',
    period: '2019 – 2022',
  },
  {
    degree: 'Matriculation (Science)',
    school: 'Sadiq Public School',
    period: '2017 – 2019',
  },
]

export default function Certifications() {
  return (
    <section id="education" className="certs">
      <div className="container">
        <div className="section-head reveal-up">
          <h2 className="section-title grad-blue">Education &amp; Certifications</h2>
          <p className="section-desc">My academic background and professional courses</p>
        </div>

        <div className="certs-layout">
          <div className="edu-col">
            <h3 className="col-heading reveal-up">Education</h3>
            <div className="edu-timeline">
              {education.map((e, i) => (
                <div
                  key={e.degree}
                  className="edu-item reveal-up"
                  style={{ '--i': i + 1 } as React.CSSProperties}
                >
                  <span className="edu-period">{e.period}</span>
                  <h4>{e.degree}</h4>
                  <p>{e.school}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="cert-col">
            <h3 className="col-heading reveal-up">Courses &amp; Certifications</h3>
            <div className="cert-list">
              {items.map((c, i) => (
                <div
                  key={c.title}
                  className="cert-card reveal-up"
                  style={{ '--i': i + 1 } as React.CSSProperties}
                >
                  <span className="cert-icon">{c.icon}</span>
                  <div className="cert-body">
                    <div className="cert-top">
                      <h4>{c.title}</h4>
                      <span className="cert-period">{c.period}</span>
                    </div>
                    <p className="cert-org">{c.org}</p>
                    <p className="cert-desc">{c.desc}</p>
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-verify-btn"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                        <path d="M9 12l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="12" r="9" />
                      </svg>
                      Verify Badge
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="learning-box reveal-up" style={{ '--i': 1 } as React.CSSProperties}>
          <h3 className="learning-title">Continuous Learning</h3>
          <p className="learning-desc">
            I am committed to staying current with the latest technologies in AI and full-stack
            development. These certifications and academic pursuits reflect my dedication to
            professional growth in machine learning, data science, and modern web technologies.
          </p>
          <div className="learning-stats">
            <div className="learning-stat">
              <span className="stat-num">3</span>
              <span className="stat-label">Certifications</span>
            </div>
            <div className="learning-stat">
              <span className="stat-num">3</span>
              <span className="stat-label">Degrees</span>
            </div>
            <div className="learning-stat">
              <span className="stat-num">2</span>
              <span className="stat-label">IBM Courses</span>
            </div>
            <div className="learning-stat">
              <span className="stat-num">1</span>
              <span className="stat-label">CCNA</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
