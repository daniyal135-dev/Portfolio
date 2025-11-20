'use client'

import { useEffect, useRef } from 'react'
import './Experience.css'

const experiences = [
  {
    company: 'Robx.AI',
    position: 'AI Developer Intern',
    period: 'Jan 2025 – Mar 2025',
    location: 'Remote',
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    description: [
      'Developed an AI-powered chatbot to automate responses and improve user engagement.',
      'Implemented YOLOv8-based real-time object detection, enhancing accuracy and speed.',
      'Built an AI-driven presentation generator, automating PowerPoint creation from text inputs.',
      'Improved AI-based background removal workflows for seamless image editing.',
      'Conducted data preprocessing and cleaning to ensure high-quality ML inputs.'
    ]
  },
  {
    company: 'Ksoft',
    position: 'Intern – Artificial Intelligence & Machine Learning',
    period: 'Oct 2024 – Jan 2025',
    location: 'Islamabad, Pakistan',
    icon: '💼',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    description: [
      'Developed a Python-based LAN Messenger for local network communication within the organization.',
      'Implemented a YOLO-based model trained on a custom car license plate dataset for real-time detection and number extraction.',
      'Worked on Machine Learning and Deep Learning models including ANN and CNN for image classification tasks.',
      'Built a Recommendation System to suggest relevant items based on user data and preferences.'
    ]
  }
]

export default function Experience() {
  const experienceRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in')
            }, index * 200)
          }
        })
      },
      { threshold: 0.1 }
    )

    const items = experienceRef.current?.querySelectorAll('.experience-item')
    items?.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-accent">Professional</span> Experience
          </h2>
          <p className="section-subtitle">My journey in AI & Machine Learning development</p>
        </div>
        <div className="experience-timeline" ref={experienceRef}>
          {experiences.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="experience-line"></div>
              <div className="experience-dot" style={{ background: exp.gradient }}>
                <span className="experience-icon">{exp.icon}</span>
              </div>
              <div className="experience-content">
                <div className="experience-header">
                  <div>
                    <h3 className="experience-company">{exp.company}</h3>
                    <p className="experience-position">{exp.position}</p>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-period">{exp.period}</span>
                    <span className="experience-location">📍 {exp.location}</span>
                  </div>
                </div>
                <ul className="experience-description">
                  {exp.description.map((item, itemIndex) => (
                    <li key={itemIndex}>
                      <span className="bullet"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
