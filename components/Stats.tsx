'use client'

import { useEffect, useRef, useState } from 'react'
import './Stats.css'

const stats = [
  { number: 2, suffix: '+', label: 'Years of Experience', icon: '💼' },
  { number: 10, suffix: '+', label: 'Projects Completed', icon: '🚀' },
  { number: 2, suffix: '', label: 'Internships', icon: '🎓' },
  { number: 5, suffix: '+', label: 'Technologies Mastered', icon: '⚡' }
]

export default function Stats() {
  const statsRef = useRef<HTMLDivElement>(null)
  const [counted, setCounted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !counted) {
            setCounted(true)
          }
        })
      },
      { threshold: 0.5 }
    )

    if (statsRef.current) {
      observer.observe(statsRef.current)
    }

    return () => observer.disconnect()
  }, [counted])

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid" ref={statsRef}>
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number-wrapper">
                <span className="stat-number" data-target={stat.number}>
                  {counted ? stat.number : 0}
                </span>
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
