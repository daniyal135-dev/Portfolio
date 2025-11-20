'use client'

import { useEffect, useRef } from 'react'
import './Skills.css'

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: '💻',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    skills: ['Python', 'JavaScript', 'HTML', 'CSS', 'C++']
  },
  {
    title: 'Web Development',
    icon: '🌐',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    skills: ['Django', 'Flask', 'React', 'Next.js', 'REST APIs']
  },
  {
    title: 'Machine Learning',
    icon: '🤖',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'Deep Learning', 'Computer Vision', 'NLP']
  },
  {
    title: 'DevOps & Tools',
    icon: '⚙️',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    skills: ['Docker', 'GitLab', 'Git', 'Linux', 'Windows']
  },
  {
    title: 'Data Handling',
    icon: '📊',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    skills: ['Data Scraping', 'Data Extraction', 'Data Migration', 'Web Scraping', 'Selenium', 'Beautiful Soup']
  },
  {
    title: 'Databases',
    icon: '🗄️',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL']
  }
]

export default function Skills() {
  const skillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('animate-in')
            }, index * 100)
          }
        })
      },
      { threshold: 0.1 }
    )

    const cards = skillsRef.current?.querySelectorAll('.skill-category')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-accent">Technical</span> Skills
          </h2>
          <p className="section-subtitle">Technologies and tools I work with</p>
        </div>
        <div className="skills-grid" ref={skillsRef}>
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="skill-category-header">
                <div className="skill-icon" style={{ background: category.gradient }}>
                  <span>{category.icon}</span>
                </div>
                <h3 className="skill-category-title">{category.title}</h3>
              </div>
              <div className="skill-tags">
                {category.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
