'use client'

import { useEffect, useRef } from 'react'

interface Node {
  x: number
  y: number
  vx: number
  vy: number
  r: number
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let raf = 0
    let nodes: Node[] = []
    const linkDist = 160

    const setup = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const count = Math.min(120, Math.floor((canvas.width * canvas.height) / 13000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.75,
        vy: (Math.random() - 0.5) * 0.75,
        r: Math.random() * 1.5 + 0.7,
      }))
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Connecting lines with a soft blue glow
      ctx.shadowBlur = 6
      ctx.shadowColor = 'rgba(79, 158, 255, 0.5)'
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        n.x += n.vx
        n.y += n.vy
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j]
          const dx = n.x - m.x
          const dy = n.y - m.y
          const dist = Math.hypot(dx, dy)
          if (dist < linkDist) {
            const o = (1 - dist / linkDist) * 0.45
            ctx.beginPath()
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(m.x, m.y)
            ctx.strokeStyle = `rgba(79, 158, 255, ${o})`
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // Glowing nodes
      ctx.shadowBlur = 10
      ctx.shadowColor = 'rgba(96, 165, 250, 0.8)'
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(120, 180, 255, 0.9)'
        ctx.fill()
      }
      ctx.shadowBlur = 0

      raf = requestAnimationFrame(render)
    }

    setup()
    render()
    window.addEventListener('resize', setup)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', setup)
    }
  }, [])

  return (
    <div className="bg-network">
      <div className="bg-blur-glow bg-blur-1" />
      <div className="bg-blur-glow bg-blur-2" />
      <div className="bg-blur-glow bg-blur-3" />
      <canvas ref={canvasRef} />
    </div>
  )
}
