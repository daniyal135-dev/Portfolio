'use client'

import { useEffect, useRef } from 'react'
import './Profile.css'

export default function Profile() {
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in')
          }
        })
      },
      { threshold: 0.1 }
    )

    if (profileRef.current) {
      observer.observe(profileRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="home" className="profile-section" ref={profileRef}>
      <div className="profile-bg-animation"></div>
      <div className="container">
        <div className="profile-content">
          <div className="profile-image">
            <div className="image-placeholder float">
              <div className="image-glow"></div>
              <span>MD</span>
            </div>
            <div className="floating-elements">
              <div className="floating-element element-1">🚀</div>
              <div className="floating-element element-2">💻</div>
              <div className="floating-element element-3">🤖</div>
              <div className="floating-element element-4">⚡</div>
            </div>
          </div>
          <div className="profile-info">
            <div className="profile-badge">AI & ML Developer</div>
            <h1 className="profile-name">
              <span className="gradient-text">Muhammad Danyal</span>
            </h1>
            <p className="profile-title">Building Intelligent Solutions</p>
            <p className="profile-description">
              AI & Machine Learning enthusiast with hands-on experience developing AI-driven solutions 
              using Python, NLP, and Computer Vision. Passionate about leveraging Deep Learning and 
              Object Detection to solve real-world challenges through automation and model optimization.
            </p>
            <div className="profile-tags">
              <span className="tag">AI/ML</span>
              <span className="tag">Computer Vision</span>
              <span className="tag">NLP</span>
              <span className="tag">Deep Learning</span>
              <span className="tag">YOLO</span>
              <span className="tag">PyTorch</span>
              <span className="tag">TensorFlow</span>
              <span className="tag">Next.js</span>
            </div>
            <div className="profile-links">
              <a href="https://www.linkedin.com/in/m-danyal-dev/" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <span>LinkedIn</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M7 3L14 10L7 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </a>
              <a href="mailto:daniyal.dev135@gmail.com" className="btn btn-outline">
                <span>Email Me</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M3 5L10 10L17 5M3 15H17V5H3V15Z" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </a>
            </div>
            <div className="resume-links">
              <a href="https://flowcv.com/resume/jh9s17auu3" target="_blank" rel="noopener noreferrer" className="btn btn-resume-view">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 2L3 7V17C3 17.5304 3.21071 18.0391 3.58579 18.4142C3.96086 18.7893 4.46957 19 5 19H15C15.5304 19 16.0391 18.7893 16.4142 18.4142C16.7893 18.0391 17 17.5304 17 17V7L10 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M10 2V10L17 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>View Live Resume</span>
              </a>
              <a href="/resume.pdf" download="Muhammad-Danyal-Resume.pdf" className="btn btn-resume-download">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 13V3M10 13L6 9M10 13L14 9M3 17H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
