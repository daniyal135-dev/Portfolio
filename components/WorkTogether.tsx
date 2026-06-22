import './WorkTogether.css'

const RESUME_URL = 'https://flowcv.com/resume/jh9s17auu3'

export default function WorkTogether() {
  return (
    <section className="work-together">
      <div className="container">
        <div className="work-together-box reveal-up">
          <h2 className="work-together-title">Ready to Work Together?</h2>
          <p className="work-together-desc">
            Download my resume to learn more about my experience and qualifications.
            I&apos;m excited to discuss how I can contribute to your next AI or full-stack project.
          </p>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="work-together-btn"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Download Resume
          </a>
        </div>
      </div>
    </section>
  )
}
