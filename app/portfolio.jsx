'use client'
import { useState, useRef, useEffect } from 'react'
import { projects, imageURL, services, steps, contact } from './content'

const url = p => '/projects/' + p.slug + '/'
const format = p => (p.photo ? 'Photograph' : 'Visualization')
const nav = ['Work', 'Studio', 'Services', 'Process']
function Logo () {
  return (
    <svg
      className='logo'
      viewBox='0 0 146 74'
      fill='none'
      aria-label='PDU Architect'
      role='img'
    >
      <g
        stroke='currentColor'
        strokeWidth='9.5'
        strokeLinejoin='round'
        strokeLinecap='square'
      >
        <path d='M6 64V27Q6 17 16 17H31Q41 17 41 27V40Q41 49 31 49H6' />
        <path d='M90 6V39Q90 49 80 49H64Q54 49 54 39V27Q54 17 64 17H90' />
        <path d='M104 21V39Q104 49 114 49H130Q140 49 140 39V21' />
      </g>
      <text
        x='20'
        y='71'
        fill='#ff2d36'
        fontFamily='Arial,sans-serif'
        fontSize='16'
        fontWeight='bold'
        letterSpacing='6.3'
      >
        architect
      </text>
    </svg>
  )
}
function Header ({ detail }) {
  const [open, setOpen] = useState(false)
  const [down, setDown] = useState(false)
  useEffect(() => {
    const scroll = () => setDown(window.scrollY > 55)
    const esc = e => {
      if (e.key === 'Escape') setOpen(false)
    }
    scroll()
    window.addEventListener('scroll', scroll)
    document.addEventListener('keydown', esc)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('keydown', esc)
    }
  }, [])
  return (
    <header
      className={
        'wrap flex items-center justify-between ' +
        (down ? 'solid ' : '') +
        (open ? 'open' : '')
      }
    >
      <a
        href={detail ? '/' : '#top'}
        onClick={() => setOpen(false)}
        aria-label='PDU Architect home'
      >
        <Logo />
      </a>
      <nav aria-label='Main' id='main-nav'>
        {nav.map(n => (
          <a
            onClick={() => setOpen(false)}
            key={n}
            href={(detail ? '/' : '') + '#' + n.toLowerCase()}
          >
            {n}
          </a>
        ))}
      </nav>
      <a href='#contact' onClick={() => setOpen(false)} className='touch'>
        Get in touch
      </a>
      <button
        className='burger'
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls='main-nav'
        onClick={() => setOpen(!open)}
      >
        <i />
        <i />
      </button>
    </header>
  )
}
function Chevron ({ left = false }) {
  return (
    <svg
      width='22'
      height='22'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='1.6'
      aria-hidden='true'
    >
      <path d={left ? 'M15 5L8 12L15 19' : 'M9 5L16 12L9 19'} />
    </svg>
  )
}
function Hero () {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [away, setAway] = useState(false)
  const start = useRef()
  const hero = useRef()
  const selected = projects.slice(0, 3)
  const p = selected[index]
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) setPaused(true)
    const check = () =>
      setAway(
        document.hidden || hero.current?.getBoundingClientRect().bottom < 10
      )
    document.addEventListener('visibilitychange', check)
    window.addEventListener('scroll', check)
    check()
    return () => {
      document.removeEventListener('visibilitychange', check)
      window.removeEventListener('scroll', check)
    }
  }, [])
  const next = offset => setIndex(i => (i + offset + 3) % 3)
  return (
    <section
      ref={hero}
      className={'hero ' + (paused || away ? 'paused' : '')}
      aria-label='Featured projects'
      onTouchStart={e => (start.current = e.touches[0].clientX)}
      onTouchEnd={e => {
        const delta = e.changedTouches[0].clientX - start.current
        if (Math.abs(delta) > 65) next(delta < 0 ? 1 : -1)
      }}
    >
      <div className='scene'>
        {selected.map((item, i) => (
          <div
            key={item.id}
            aria-hidden={i !== index}
            className={'frame ' + (index === i ? 'active' : '')}
          >
            <img
              fetchPriority={i === 0 ? 'high' : 'low'}
              src={imageURL(item.id)}
              alt={item.alt}
            />
          </div>
        ))}
      </div>
      <div className='headline wrap'>
        <p className='eyebrow'>Ballesteros, Cagayan</p>
        <h1>
          Architecture
          <br />
          for <em>living</em>
          <span>.</span>
        </h1>
        <a className='cta inline-flex items-center' href='#work'>
          <svg
            width='15'
            height='15'
            fill='currentColor'
            viewBox='0 0 15 15'
            aria-hidden='true'
          >
            <path d='M0 0h6v6H0zM9 0h6v6H9zM0 9h6v6H0zM9 9h6v6H9z' />
          </svg>
          Explore projects
        </a>
      </div>
      <div className='rail flex items-center justify-between'>
        <div className='counter flex items-center'>
          <button
            className='pause'
            onClick={() => setPaused(!paused)}
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
          >
            <svg
              width='16'
              height='16'
              viewBox='0 0 16 16'
              fill='currentColor'
              aria-hidden='true'
            >
              <path
                d={paused ? 'M3 1L15 8L3 15Z' : 'M3 1h3v14H3zM10 1h3v14h-3z'}
              />
            </svg>
          </button>
          <span>0{index + 1}</span>
          <div className='segments flex' key={index}>
            {selected.map((item, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={'Show ' + item.name}
                aria-current={i === index}
              >
                <i
                  className={
                    i === index ? 'playing' : i < index ? 'played' : ''
                  }
                  onAnimationEnd={e => {
                    if (e.animationName === 'progress' && i === index) next(1)
                  }}
                />
              </button>
            ))}
          </div>
          <span className='total'>03</span>
        </div>
        <div className='feature flex items-center'>
          <a key={index} href={url(p)}>
            <strong>{p.name}</strong>
            <small>
              {p.category} &nbsp;/&nbsp; {format(p)}
            </small>
          </a>
          <button
            className='round'
            aria-label='Previous project'
            onClick={() => next(-1)}
          >
            <Chevron left />
          </button>
          <button
            className='round'
            aria-label='Next project'
            onClick={() => next(1)}
          >
            <Chevron />
          </button>
        </div>
      </div>
    </section>
  )
}
function Gallery () {
  const [cat, set] = useState('All')
  const shown = projects.filter(p => cat === 'All' || p.category === cat)
  return (
    <section className='wrap section' id='work'>
      <div className='work-top flex justify-between items-end flex-wrap gap-6'>
        <h2>
          Selected <em>work</em>
        </h2>
        <div className='filters flex flex-wrap'>
          {['All', ...new Set(projects.map(p => p.category))].map(c => (
            <button key={c} aria-pressed={cat === c} onClick={() => set(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div className='gallery' key={cat}>
        {shown.map(p => (
          <a className={'card reveal pic' + p.id} href={url(p)} key={p.id}>
            <div className='crop'>
              <img loading='lazy' src={imageURL(p.id)} alt={p.alt} />
              <span>View project</span>
            </div>
            <h3>{p.name}</h3>
            <p>
              {p.category} &nbsp; / &nbsp; {format(p)}
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}
function Studio () {
  return (
    <>
      <section id='studio' className='story'>
        <div className='scene'>
          <img src={imageURL(2)} loading='lazy' alt={projects[3].alt} />
        </div>
        <div className='wrap reveal'>
          <p className='eyebrow'>The studio</p>
          <h2>
            Paul <em>Umbalin</em>
          </h2>
          <p className='body'>
            Based in Ballesteros, Cagayan, Paul Umbalin is the architect behind
            PDU Architect. His work ranges from family homes and commercial
            spaces to places where communities gather.
          </p>
        </div>
      </section>
      <section className='wrap section philosophy reveal'>
        <p className='eyebrow'>Design philosophy</p>
        <h2>
          A shaded porch. A room that catches the breeze.{' '}
          <em>A place to stay awhile.</em>
        </h2>
        <p className='body'>
          We begin with small details of daily life. Where does the family sit
          when the afternoon gets hot? Which window should face the garden?
          Those answers shape the plan.
        </p>
      </section>
      <section className='wrap section services' id='services'>
        <h2>Services</h2>
        <div>
          {services.map(([title, text], i) => (
            <details key={title} name='services' open={i === 0}>
              <summary>{title}</summary>
              <p className='body'>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <section className='process wrap' id='process'>
        <div className='sticky-photo'>
          <img src={imageURL(9)} alt={projects[5].alt} loading='lazy' />
        </div>
        <div className='steps'>
          <p className='eyebrow'>Our process</p>
          {steps.map(([title, text]) => (
            <div className='step reveal' key={title}>
              <h2>{title}</h2>
              <p className='body'>{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
function Footer () {
  const [method, setMethod] = useState('')
  const modal = useRef()
  return (
    <footer id='contact' className='wrap'>
      <p className='eyebrow'>Get in touch</p>
      <h2>
        Let’s talk about
        <br />
        your <em>project</em>
        <span>.</span>
      </h2>
      <div className='actions flex flex-wrap gap-4'>
        {['Messenger', 'Call the studio'].map((label, i) => {
          const href = i
            ? contact.phone
              ? 'tel:' + contact.phone
              : ''
            : contact.messenger
          const inside = (
            <>
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='currentColor'
                aria-hidden='true'
              >
                <path
                  fillRule='evenodd'
                  d={
                    i
                      ? 'M5 2h3l2 6-3 2q2 5 7 7l2-3 6 2v3q0 3-3 3C11 22 2 13 2 5Q2 2 5 2Z'
                      : 'M12 1C-1 1-2 15 4 19l.5 4 4-2C25 25 29 1 12 1ZM5 15l5.5-7 4 3L19 8l-5 7-4-3Z'
                  }
                />
              </svg>
              {label}
            </>
          )
          return href ? (
            <a
              key={i}
              className='cta'
              href={href}
              target={i === 0 ? '_blank' : undefined}
              rel={i === 0 ? 'noopener noreferrer' : undefined}
            >
              {inside}
            </a>
          ) : (
            <button
              key={i}
              className='cta'
              onClick={() => {
                setMethod(label)
                modal.current.showModal()
              }}
            >
              {inside}
            </button>
          )
        })}
      </div>
      <div className='footline flex justify-between items-center flex-wrap gap-5'>
        <Logo />
        <p>Ballesteros, Cagayan, Philippines</p>
        <a href='#top'>Back to top</a>
      </div>
      <dialog
        ref={modal}
        aria-labelledby='demo-title'
        onClick={e => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <div>
          <p className='eyebrow'>Private preview</p>
          <h3 id='demo-title'>{method}</h3>
          <p className='body'>
            {method === 'Messenger'
              ? 'The studio’s Messenger link will go here. No message was sent.'
              : 'The studio’s phone number will go here. No call was placed.'}
          </p>
          <button className='cta' onClick={() => modal.current.close()}>
            Close
          </button>
        </div>
      </dialog>
    </footer>
  )
}
function Project ({ slug }) {
  const i = projects.findIndex(p => p.slug === slug),
    p = projects[i],
    next = projects[(i + 1) % projects.length]
  const zoom = useRef()
  return (
    <article className='project wrap'>
      <a className='eyebrow' href='/#work'>
        All projects
      </a>
      <h1>{p.name}</h1>
      <p className='meta'>
        {p.category} &nbsp; / &nbsp; {format(p)}
        {p.location && '  /  ' + p.location}
      </p>
      <button
        aria-label='Enlarge image'
        className={'full ' + (p.id === 2 ? 'tall' : '')}
        onClick={() => zoom.current.showModal()}
      >
        <img src={imageURL(p.id)} alt={p.alt} />
        <span aria-hidden='true'>+</span>
      </button>
      <dialog
        className='viewer'
        ref={zoom}
        aria-label={p.name}
        onClick={() => zoom.current.close()}
      >
        <img src={imageURL(p.id)} alt={p.alt} />
        <button aria-label='Close enlarged image'>×</button>
      </dialog>
      <div className='notes'>
        <p>{p.text}</p>
        <p className='body'>{p.detail}</p>
      </div>
      <a className='next' href={url(next)}>
        <img src={imageURL(next.id)} alt='' loading='lazy' />
        <div>
          <p className='eyebrow'>Next project</p>
          <h2>{next.name}</h2>
        </div>
      </a>
    </article>
  )
}
export function Portfolio ({ slug }) {
  const [intro, setIntro] = useState(false)
  useEffect(() => {
    if (
      !slug &&
      !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      try {
        if (!sessionStorage.getItem('pduShown')) {
          setIntro(true)
          sessionStorage.setItem('pduShown', '1')
        }
      } catch {}
    }
  }, [slug])
  return (
    <div id='top'>
      {intro && (
        <div
          aria-hidden='true'
          className='intro'
          onAnimationEnd={e => {
            if (e.animationName === 'lift') setIntro(false)
          }}
        >
          <Logo />
        </div>
      )}
      <Header detail={!!slug} />
      <main>
        {slug ? (
          <Project slug={slug} />
        ) : (
          <>
            <Hero />
            <Gallery />
            <Studio />
          </>
        )}
      </main>
      <Footer />
    </div>
  )
}
