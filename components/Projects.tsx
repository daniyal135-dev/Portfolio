'use client'

import { useEffect, useRef } from 'react'
import './Projects.css'

const projects = [
  {
    title: 'Deep Media Investigation (DMI) Platform',
    description: 'Built a Next.js–Python full-stack web application for detecting deepfake media across images, videos, and text using a fine-tuned ResNet50 model with transfer learning, achieving 94% accuracy in real-time classification.',
    details: 'Implemented Grad-CAM heatmap visualization for explainable AI decisions, integrated Django REST Framework backend with PostgreSQL database, and deployed using Docker containerization for scalable production environments.',
    tags: ['Next.js', 'Python', 'Django', 'ResNet50', 'PostgreSQL', 'Docker', 'Grad-CAM'],
    status: 'To be launched soon',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  {
    title: 'NLP-based Virtual Assistant',
    description: 'Developed a Python-Flask application with PDF upload, advanced text analytics including tokenization, sentiment analysis, translation, and summarization.',
    details: 'Built a chatbot interface for extracting and interacting with key document insights, enabling users to query and understand complex documents efficiently.',
    tags: ['Python', 'Flask', 'NLP', 'Chatbot', 'PDF Processing'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  {
    title: 'Computer Vision Image Recognition System',
    description: 'Built a React–Python application integrating multiple deep learning models for accurate real-time image recognition.',
    details: 'Integrated MobileNetV2 (cats vs. dogs), VGG16 (flower classification), and YOLOv8 (object detection) with fine-tuning for production-ready performance.',
    tags: ['React', 'Python', 'MobileNetV2', 'VGG16', 'YOLOv8', 'Computer Vision'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    title: 'TikTok Automation Bot',
    description: 'Developed a Python-based bot that automates keyword-driven engagement by posting targeted comments on niche-related TikTok videos.',
    details: 'Implemented intelligent content analysis and automated interaction to boost brand visibility and audience reach with high precision targeting.',
    tags: ['Python', 'Automation', 'Selenium', 'Web Scraping'],
    status: 'Completed',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  }
]

export default function Projects() {
  const projectsRef = useRef<HTMLDivElement>(null)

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

    const cards = projectsRef.current?.querySelectorAll('.project-card')
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <span className="title-accent">Recent</span> Projects
          </h2>
          <p className="section-subtitle">Showcasing my latest work in AI, ML, and full-stack development</p>
        </div>
        <div className="projects-grid" ref={projectsRef}>
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div className="project-icon" style={{ background: project.gradient }}>
                  <span>{project.title.charAt(0)}</span>
                </div>
                <div className="project-header-content">
                  <h3 className="project-title">{project.title}</h3>
                  <span className={`project-status ${project.status === 'To be launched soon' ? 'status-coming-soon' : ''}`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <p className="project-details">{project.details}</p>
              <div className="project-tags">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="project-tag">{tag}</span>
                ))}
              </div>
              <div className="project-footer">
                <a href="#" className="project-link">
                  View Project
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
