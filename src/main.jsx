import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import ArtistInfo from './ArtistInfo'
import { paintings } from './paintings'
import './style.css'

function Details({ work }) {
  return <>
    <strong>{work.title}</strong>
    <span>{work.description}</span>
    <small>{work.size || 'Size on request'} · {work.sold ? 'Sold' : 'Available'}</small>
  </>
}

function Gallery() {
  const scene = useRef(null)
  const firstScreen = useRef(null)
  const dialog = useRef(null)
  const [selected, select] = useState(null)

  useEffect(() => {
    const hero = scene.current
    const observer = new IntersectionObserver(([entry]) => {
      hero.inert = !entry.isIntersecting && entry.boundingClientRect.top < 0
    })
    observer.observe(firstScreen.current)

    // Browsers with scroll timelines run the transforms directly from CSS.
    if (CSS.supports('animation-timeline: scroll(root)') && CSS.supports('animation-range: 0px 100svh')) {
      return () => observer.disconnect()
    }

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const title = hero.querySelector('h1')
    let distance, tiles, frame = 0, previousProgress = -1
    function draw() {
      frame = 0
      if (motion.matches) return
      const progress = Math.max(0, Math.min(1, window.scrollY / distance))
      if (progress === previousProgress) return
      previousProgress = progress
      for (const { tile, x, y } of tiles) {
        tile.style.transform = `translate3d(${x * progress}%, ${y * progress}%, 0)`
      }
      title.style.opacity = Math.max(0, 1 - progress * 4)
    }
    function measure() {
      previousProgress = -1
      distance = hero.clientHeight
      tiles = Array.from(hero.querySelectorAll('.tile'), tile => {
        const style = getComputedStyle(tile)
        return { tile, x: parseFloat(style.getPropertyValue('--x')), y: parseFloat(style.getPropertyValue('--y')) }
      })
      draw()
    }
    function schedule() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(measure)
    resize.observe(hero)
    motion.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      motion.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
    }
  }, [])

  useEffect(() => {
    if (selected) dialog.current.showModal()
  }, [selected])

  return <>
    <div className="runway" id="top">
      <div className="first-screen" ref={firstScreen} aria-hidden="true" />
      <section className="scene" ref={scene} aria-labelledby="artist">
        <h1 id="artist">Ana Brockmann <em>Aldasoro</em></h1>
        {paintings.map(work => <button key={work.id} className={'tile ' + work.id}
          onClick={() => select(work)} aria-label={'View ' + work.title} aria-describedby={'caption-' + work.id}>
          <img src={work.preview} alt="" />
          <span className="caption" id={'caption-' + work.id}><Details work={work} /></span>
        </button>)}
      </section>
    </div>
    <nav className="directory" id="menu" aria-label="Portfolio sections">
      <div>{['Gallery', 'About', 'Contact'].map(label =>
        <a key={label} href={'#' + label.toLowerCase()}>{label}</a>
      )}</div>
    </nav>
    <section className="collection" id="gallery" aria-labelledby="gallery-title">
      <h2 id="gallery-title">Gallery</h2>
      <div className="works">{paintings.map(work =>
        <button key={work.id} onClick={() => select(work)} aria-label={'View ' + work.title}>
          <img src={work.preview} loading="lazy" alt="" />
          <strong>{work.title}</strong>
          <small>{work.size || 'Size on request'} · {work.sold ? 'Sold' : 'Available'}</small>
        </button>
      )}</div>
    </section>
    <dialog ref={dialog} onClose={() => select(null)} aria-labelledby="detail-title"
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      {selected && <figure>
        <button className="close" onClick={() => dialog.current.close()} aria-label="Close painting">×</button>
        <img src={selected.image} alt={selected.description} />
        <figcaption><h2 id="detail-title">{selected.title}</h2><p>{selected.description}</p>
          <small>{selected.size || 'Size on request'} · {selected.sold ? 'Sold' : 'Available'}</small>
        </figcaption>
      </figure>}
    </dialog>
  </>
}

function App() {
  return <main><Gallery /><ArtistInfo /></main>
}

createRoot(document.getElementById('root')).render(<App />)
