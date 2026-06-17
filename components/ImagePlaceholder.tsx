import './ImagePlaceholder.css'

interface Props {
  label: string
  className?: string
  src?: string
  alt?: string
}

export default function ImagePlaceholder({ label, className = '', src, alt = '' }: Props) {
  if (src) {
    return <img src={src} alt={alt || label} className={`img-real ${className}`} />
  }

  return (
    <div className={`img-ph ${className}`} aria-label={label}>
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <span>{label}</span>
      <small>Add your image later</small>
    </div>
  )
}
