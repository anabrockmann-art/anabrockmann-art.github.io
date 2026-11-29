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
  const dialog = useRef(null)
  const [selected, select] = useState(null)

  useEffect(() => {
    const gallery = scene.current
    let frame = 0
    function draw() {
      frame = 0
      const height = gallery.clientHeight
      const progress = Math.min(1, Math.max(0, window.scrollY / height))
      gallery.style.setProperty('--progress', progress)
      gallery.inert = progress >= 1
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw)
    }
    draw()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  useEffect(() => {
    if (selected) dialog.current.showModal()
  }, [selected])

  return <>
    <div className="runway" id="top">
      <section className="scene" id="gallery" ref={scene} aria-labelledby="artist">
        <h1 id="artist">Ana Brockmann <em>Aldasoro</em></h1>
        {paintings.map(work => <button key={work.id} className={'tile ' + work.id}
          onClick={() => select(work)} aria-label={'View ' + work.title} aria-describedby={'caption-' + work.id}>
          <img src={work.image} alt="" />
          <span className="caption" id={'caption-' + work.id}><Details work={work} /></span>
        </button>)}
      </section>
    </div>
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
