import { useEffect, useRef, useState } from 'react'
import { gsap, onMouse, reducedMotion } from '../lib/gsap'

type Status = 'loading' | 'ready' | 'error'

export default function ScrollVideo({ src: initialSrc, fallbackSrc }: { src: string; fallbackSrc?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState(initialSrc)
  const [status, setStatus] = useState<Status>('loading')
  const [progress, setProgress] = useState(0)

  // Source : HLS.js pour les .m3u8, lecture native sinon.
  useEffect(() => {
    const video = videoRef.current!
    let disposed = false
    let hls: { destroy(): void } | undefined

    const onReady = () => setStatus('ready')
    const onError = () => (fallbackSrc && src !== fallbackSrc ? setSrc(fallbackSrc) : setStatus('error'))
    const onProgress = () => {
      const { buffered, duration } = video
      if (buffered.length && duration)
        setProgress(Math.min(100, Math.round((buffered.end(buffered.length - 1) / duration) * 100)))
    }
    // iOS n'affiche les images d'une vidéo en pause qu'après une lecture amorcée au toucher.
    const prime = () => {
      video.play().then(() => video.pause(), () => {})
    }

    video.addEventListener('canplay', onReady)
    video.addEventListener('error', onError)
    video.addEventListener('progress', onProgress)
    addEventListener('touchend', prime, { once: true })
    // Un réseau lent ne doit jamais laisser le visiteur bloqué derrière le chargement.
    const timeout = setTimeout(() => setStatus((s) => (s === 'loading' ? 'ready' : s)), 10000)

    const isHls = /\.m3u8($|\?)/.test(src)
    if (isHls && !video.canPlayType('application/vnd.apple.mpegurl')) {
      import('hls.js').then(({ default: Hls }) => {
        if (disposed) return
        if (!Hls.isSupported()) return onError()
        const player = new Hls()
        player.on(Hls.Events.ERROR, (_, data) => data.fatal && onError())
        player.loadSource(src)
        player.attachMedia(video)
        hls = player
      }, onError)
    } else {
      video.src = src
      video.load()
    }

    return () => {
      disposed = true
      clearTimeout(timeout)
      hls?.destroy()
      video.removeEventListener('canplay', onReady)
      video.removeEventListener('error', onError)
      video.removeEventListener('progress', onProgress)
      removeEventListener('touchend', prime)
    }
  }, [src, fallbackSrc])

  // Le scroll pilote le temps de la vidéo.
  useEffect(() => {
    const video = videoRef.current!
    const ease = reducedMotion() ? 1 : 0.08
    let currentTime = 0
    let frame = 0
    const tick = () => {
      frame = requestAnimationFrame(tick)
      if (!video.duration || !Number.isFinite(video.duration)) return
      const range = document.documentElement.scrollHeight - innerHeight
      const scroll = range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0
      const targetTime = scroll * (video.duration - 0.05)
      currentTime += (targetTime - currentTime) * ease
      if (!video.seeking && Math.abs(currentTime - video.currentTime) > 0.01)
        video.currentTime = currentTime
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const wrapper = wrapperRef.current!
    const stop = onMouse((x, y) =>
      gsap.to(wrapper, { x: x * 30, y: y * 30, duration: 1.5, ease: 'power2.out', overwrite: 'auto' }),
    )
    return () => {
      stop()
      gsap.killTweensOf(wrapper)
    }
  }, [])

  return (
    <>
      <div className="fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div ref={wrapperRef} className="h-full w-full" style={{ transform: 'scale(1.05)' }}>
          <video
            ref={videoRef}
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className="h-full w-full object-cover"
            style={{ transform: 'scale(1.35)' }}
          />
          {status === 'error' && (
            <img
              src="/images/secours.webp"
              alt=""
              className="absolute inset-0 h-full w-full object-cover brightness-50"
            />
          )}
        </div>
      </div>
      {status === 'loading' && (
        <div role="status" className="fixed inset-0 z-50 grid place-items-center bg-black text-base">
          Chargement… {progress} %
        </div>
      )}
    </>
  )
}
