'use client'

import TypeWriter from './TypeWriter'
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

const typeWords = [
  'Full-Stack Developer',
  'Machine Learning Engineer',
  'Deep Learning Enthusiast',
  'Computer Vision Expert',
  'NLP Specialist',
]

const RESUME_URL = 'https://flowcv.com/resume/jh9s17auu3'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-badge reveal" style={{ animationDelay: '0.2s' }}>
          <span className="badge-dot" />
          Open to work
        </div>

        <h1 className="hero-name">
          {NAME.split('').map((ch, i) =>
            ch === ' ' ? (
              <span key={i} className="hero-space">&nbsp;</span>
            ) : (
              <span
                key={i}
                className="hero-letter-wrap reveal"
                style={{ animationDelay: `${0.35 + i * 0.09}s` }}
              >
                <span className="hero-letter">{ch}</span>
              </span>
            )
          )}
        </h1>

        <p className="hero-type-line reveal" style={{ animationDelay: '1.9s' }}>
          <span className="hero-type-static">AI Developer &amp;</span>{' '}
          <TypeWriter words={typeWords} />
        </p>

        <p className="hero-location reveal" style={{ animationDelay: '2.2s' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          Islamabad, Pakistan
        </p>

        <p className="hero-desc reveal" style={{ animationDelay: '2.5s' }}>
          Building intelligent AI-powered web apps with Python, React, and modern deep learning.
        </p>

        <div className="hero-icons reveal" style={{ animationDelay: '2.9s' }}>
          {icons.map((item) => (
            <span key={item.label} className="hero-icon" title={item.label}>
              <span className="hero-icon-inner">{item.svg}</span>
            </span>
          ))}
        </div>

        <div className="hero-actions reveal" style={{ animationDelay: '3.2s' }}>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
              <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
            </svg>
            View Live Resume
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
            </svg>
          </a>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
