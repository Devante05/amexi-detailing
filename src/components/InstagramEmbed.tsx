import { useEffect, useRef } from 'react'

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } }
  }
}

// Swap the reel ID here to feature a different video.
const REEL_URL = 'https://www.instagram.com/reel/DcWtPWbPOUi/'
const EMBED_SRC = 'https://www.instagram.com/embed.js'

// Instagram's official blockquote markup. The embed.js script below replaces
// this placeholder with the responsive, interactive reel player.
const EMBED_HTML = `
<blockquote class="instagram-media" data-instgrm-permalink="${REEL_URL}?utm_source=ig_embed&utm_campaign=loading" data-instgrm-version="14" style="margin:0 auto;max-width:540px;width:100%;background:#FFFFFF;border:0;border-radius:12px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);">
  <div style="padding:16px;text-align:center;">
    <a href="${REEL_URL}" target="_blank" rel="noopener noreferrer" style="color:#3897f0;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;">
      View this post on Instagram
    </a>
  </div>
</blockquote>`

interface InstagramEmbedProps {
  className?: string
  title?: string
}

export default function InstagramEmbed({ className = '', title = 'Instagram reel' }: InstagramEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = containerRef.current
    if (!node) return

    node.innerHTML = EMBED_HTML

    const process = () => window.instgrm?.Embeds?.process()

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${EMBED_SRC}"]`)
    if (existing) {
      if (window.instgrm) process()
      else existing.addEventListener('load', process, { once: true })
      return
    }

    const script = document.createElement('script')
    script.src = EMBED_SRC
    script.async = true
    script.onload = process
    document.body.appendChild(script)
  }, [])

  return <div ref={containerRef} className={className} aria-label={title} />
}
