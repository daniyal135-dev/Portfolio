import './Certifications.css'

const items = [
  {
    title: 'Python for Data Science',
    org: 'CognitiveClass.ai · IBM Developer Skills Network',
    period: '2024',
    desc: 'Data wrangling, cleaning, exploratory data analysis, and visualization using pandas, NumPy, and Matplotlib.',
    icon: '🐍',
  },
  {
    title: 'Data Analysis with Python',
    org: 'CognitiveClass.ai · IBM Developer Skills Network',
    period: '2024',
    desc: 'Data preprocessing, statistical analysis, and predictive modeling with scikit-learn, Matplotlib, and Seaborn.',
    icon: '📊',
  },
  {
    title: 'CCNA',
    org: 'Construction Technology Training Institute',
    period: '2022',
    desc: 'Routing & Switching, Subnetting, VLANs, NAT, ACLs, WAN, IP Addressing, and Network Security.',
    icon: '🌐',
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
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
