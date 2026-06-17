'use client'

import { useState } from 'react'
import ImagePlaceholder from './ImagePlaceholder'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
    window.location.href = `mailto:daniyal.dev135@gmail.com?subject=${subject}&body=${body}`
    setForm({ name: '', email: '', message: '' })
  }

  const links = [
    {
      label: 'daniyal.dev135@gmail.com',
      href: 'mailto:daniyal.dev135@gmail.com',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      ),
    },
    {
      label: '+92 336 0537447',
      href: 'tel:+923360537447',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012 4.2 2 2 0 014 2h3a2 2 0 012 1.7c.1 1 .4 1.9.7 2.8a2 2 0 01-.5 2.1L8 9.9a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0122 16.9z" />
        </svg>
      ),
    },
    {
      label: 'LinkedIn / m-danyal',
      href: 'https://www.linkedin.com/in/m-danyal',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zm1.78 13.02H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
      ),
    },
    {
      label: 'GitHub / daniyal135-dev',
      href: 'https://github.com/daniyal135-dev',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12a12 12 0 008.2 11.4c.6.1.82-.26.82-.58v-2.02c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.08 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 016 0c2.3-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.82.57A12 12 0 0024 12c0-6.63-5.37-12-12-12z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-head reveal-up">
          <h2 className="section-title grad-cyan">Let&apos;s Connect</h2>
          <p className="section-desc">
            Ready to collaborate on the next big AI innovation? Let&apos;s build something amazing together.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-form-card reveal-up">
            <div className="form-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
              <span>Send a Message</span>
            </div>
            <form onSubmit={handleSubmit}>
              <input
                type="text" placeholder="Your Name" required
                value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                type="email" placeholder="Your Email" required
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <textarea
                placeholder="Your Message" rows={4} required
                value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              <button type="submit" className="btn btn-primary launch-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" strokeLinejoin="round" />
                </svg>
                Launch Message
              </button>
            </form>
          </div>

          <div className="contact-side reveal-up" style={{ '--i': 1 } as React.CSSProperties}>
            <div className="bot-card">
              <div className="bot-avatar">
                {/* Add src="/robot.png" when ready */}
                <ImagePlaceholder label="Robot / Avatar" />
              </div>
              <p className="bot-quote">&ldquo;Ready to process your ideas into reality!&rdquo;</p>
            </div>

            <div className="connect-card">
              <h3>Connect With Me</h3>
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="connect-link">
                  <span className="connect-icon">{l.icon}</span>
                  {l.label}
                </a>
              ))}
              <p className="connect-location">Dhok Paracha, Rawalpindi, Pakistan</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
