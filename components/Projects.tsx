import './Projects.css'

const projects = [
  {
    title: 'AI Deepfake Detection Platform',
    description:
      'Full-stack Next.js–Python app detecting deepfakes across images, videos, and text using Vision Transformers (ViT) with 94% accuracy, Grad-CAM explainability, Django REST, and Docker.',
    tags: ['Next.js', 'Python', 'ViT', 'Django', 'Docker'],
    gradient: 'linear-gradient(135deg, #ec4899, #a855f7)',
    icon: '🛡️',
  },
  {
    title: 'NLP Virtual Assistant',
    description:
      'Python-Flask app with PDF upload, tokenization, sentiment analysis, translation, summarization, and a chatbot interface for extracting and interacting with document insights.',
    tags: ['Python', 'Flask', 'NLP', 'Chatbot'],
    gradient: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
    icon: '💬',
  },
  {
    title: 'Computer Vision Recognition',
    description:
      'React–Python app integrating MobileNetV2 (cats vs. dogs), VGG16 (flowers), and YOLOv8 (object detection) with fine-tuning for real-time multi-task image recognition.',
    tags: ['React', 'YOLOv8', 'VGG16', 'PyTorch'],
    gradient: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
    icon: '👁️',
  },
  {
    title: 'TikTok Automation Bot',
    description:
      'Python bot that automates keyword-driven engagement by posting targeted comments on niche TikTok videos to boost brand visibility and audience reach.',
    tags: ['Python', 'Selenium', 'Automation'],
    gradient: 'linear-gradient(135deg, #34d399, #10b981)',
    icon: '🤖',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-head reveal-up">
          <h2 className="section-title grad-pink">Featured Projects</h2>
          <p className="section-desc">
            Interactive gallery showcasing AI/ML projects that push the boundaries of what&apos;s possible
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <article
              key={p.title}
              className="project-card reveal-up"
              style={{ '--i': i } as React.CSSProperties}
            >
              <div className="project-top">
                <div className="project-icon" style={{ background: p.gradient }}>
                  <span>{p.icon}</span>
                </div>
                <div className="project-corner">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M14 5h5v5M19 5l-7 7M12 5H6a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1v-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <path d="M6 4h12a1 1 0 011 1v15l-7-4-7 4V5a1 1 0 011-1z" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.description}</p>
              <div className="project-tags">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
