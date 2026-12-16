import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from './Footer'
import { pages, plans, steps } from './pages'

const Scene = lazy(() => import('./Scene'))

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() { return this.state.failed ? null : this.props.children }
}

function Backdrop({ soft }) {
  const progress = useRef(0)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const t = ScrollTrigger.create({
      trigger: 'main',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: s => { progress.current = s.progress * 3 }
    })

    let mounted = false
    const mount = () => {
      if (mounted) return
      mounted = true
      setReady(true)
    }

    window.addEventListener('pointerdown', mount, { once: true, passive: true })
    window.addEventListener('scroll', mount, { once: true, passive: true })
    window.addEventListener('keydown', mount, { once: true, passive: true })

    const timer = setTimeout(mount, 300)

    return () => {
      t.kill()
      window.removeEventListener('pointerdown', mount)
      window.removeEventListener('scroll', mount)
      window.removeEventListener('keydown', mount)
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className={soft ? 'bg soft' : 'bg'}>
      {ready && (
        <SceneBoundary>
          <Suspense fallback={null}><Scene progress={progress} /></Suspense>
        </SceneBoundary>
      )}
    </div>
  )
}

function Growth() {
  const [step, setStep] = useState(0)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const t = ScrollTrigger.create({
      trigger: '#grow',
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: s => setStep(Math.min(steps.length - 1, Math.floor(s.progress * steps.length)))
    })
    return () => t.kill()
  }, [])

  const bubbles = steps[step][2]

  return (
    <section id="grow">
      <div className="stage">
        <div className="steps">
          <h2>How your website grows your business</h2>
          <ol>
            {steps.map(([t, d], i) => (
              <li key={t} className={i === step ? 'on' : ''}>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="bubble-stage" key={step} aria-live="polite">
          {bubbles.map(([label, sub], i) => (
            <div className={`bubble b${i}`} key={label}>
              <div className="bubble-inner">
                <strong>{label}</strong>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Plans() {
  return (
    <section className="wrap plans">
      {plans.map(([name, price, count, items]) => (
        <article key={name} className={'reveal' + (name === 'Growth' ? ' featured' : '')}>
          <h2>{name}</h2>
          <strong>{price}</strong>
          <p>{count}</p>
          <ul>
            <li><b>Fully responsive and SEO-based</b></li>
            {items.map(x => <li key={x}>{x}</li>)}
          </ul>
          <small>Domain charges are extra.</small>
          <a className="btn" href={`/contact?plan=${name}`}>Choose {name}</a>
        </article>
      ))}
    </section>
  )
}

const VALID_PLANS = [...plans.map(x => x[0]), 'Not sure']

function Contact() {
  const [plan, setPlan] = useState('')
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('plan')
    if (q && VALID_PLANS.includes(q)) setPlan(q)
  }, [])

  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    const raw = Object.fromEntries(new FormData(form))

    if (raw.website) return

    setBusy(true)
    setStatus('Sending…')
    try {
      const payload = {
        access_key: '422693c6-6486-4823-85ba-09df991becb0',
        subject: `New Myarux Enquiry from ${raw.name || 'Website Visitor'}`,
        from_name: 'Myarux Website',
        replyto: raw.email,
        name: raw.name,
        business: raw.business,
        email: raw.email,
        phone: raw.phone,
        plan: raw.plan || plan,
        type: raw.type,
        timeline: raw.timeline,
        domain: raw.domain,
        message: raw.message
      }

      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      })
      const data = await r.json().catch(() => ({}))
      if (!r.ok || !data.success) {
        throw new Error(data.message || 'Could not send. Please try again.')
      }

      form.reset()
      setPlan('')
      setStatus('Enquiry sent. Check your email for confirmation.')
    } catch (err) {
      setStatus(err.message || 'Could not send. Please try again.')
    }
    setBusy(false)
  }

  return (
    <section className="wrap">
      <form onSubmit={send}>
        <label>
          Name
          <input name="name" required maxLength="150" placeholder="Your full name" />
        </label>
        <label>
          Business name
          <input name="business" maxLength="150" placeholder="e.g. Sharma Interiors (optional)" />
        </label>
        <label>
          Email
          <input name="email" type="email" required placeholder="you@yourbusiness.com" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required pattern="[+0-9 \-]{8,15}" placeholder="+91 98765 43210" />
        </label>
        <label>
          Package
          <select name="package" value={plan} onChange={e => setPlan(e.target.value)} required>
            <option value="" disabled>Select a package…</option>
            {plans.map(([name, price, count]) => (
              <option key={name} value={name}>{name} — {price} ({count})</option>
            ))}
            <option value="Not sure">Not sure — help me choose</option>
          </select>
        </label>
        <label>
          Website type
          <select name="type" defaultValue="" required>
            <option value="" disabled>Select website type…</option>
            {['Business website', 'Online store', 'Booking website', 'Redesign', 'Other'].map(x => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="full">
          When do you need it?
          <select name="timeline" defaultValue="" required>
            <option value="" disabled>Select your timeline…</option>
            {['Within 2 weeks', 'Within a month', 'Flexible'].map(x => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Current website or domain, if any
          <input name="domain" maxLength="150" placeholder="https://yourbusiness.com (leave blank if none)" />
        </label>
        <label className="full">
          What do you need?
          <textarea name="message" rows="4" maxLength="2000" placeholder="Tell us about your business, goals, or any reference websites you like…" />
        </label>
        <input name="website" className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <button className="btn accent" disabled={busy}>
          {busy ? 'Sending…' : 'Send enquiry'}
        </button>
        <p role="status">{status}</p>
      </form>
    </section>
  )
}

export default function App({ path = '/' }) {
  const route = pages[path] ? path : '/'
  const page = pages[route]
  const home = route === '/'
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.title = page.title
    gsap.registerPlugin(ScrollTrigger)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      if (home) {
        gsap.from('.word span', {
          yPercent: 60,
          rotateX: -80,
          opacity: 0,
          stagger: 0.09,
          duration: 1.1,
          delay: 0.4,
          ease: 'power3.out'
        })
      }

      gsap.from('.title > *', {
        y: 20,
        stagger: 0.07,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform'
      })

      const items = gsap.utils.toArray('.reveal, form > label, form > button')
      if (items.length) {
        gsap.set(items, { y: 28, opacity: 0 })

        ScrollTrigger.batch(items, {
          start: 'top 95%',
          once: true,
          onEnter: batch =>
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.07,
              ease: 'power2.out',
              overwrite: true,
              clearProps: 'transform,opacity'
            })
        })
      }
    })

    return () => ctx.revert()
  }, [home, page.title])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce), (pointer: coarse)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const lenis = new Lenis({ lerp: 0.09 })
    const raf = t => lenis.raf(t * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(raf); lenis.destroy() }
  }, [])

  const light = e => {
    const x = e.clientX / innerWidth - 0.5
    const y = e.clientY / innerHeight - 0.5
    e.currentTarget.style.setProperty('--sx', `${-x * 28}px`)
    e.currentTarget.style.setProperty('--sy', `${-y * 28 + 6}px`)
  }

  return (
    <>
      <Backdrop soft={!home} />
      <header>
        <a href="/" className="logo">Myarux</a>
        <nav className="top">
          {['/about', '/services', '/packages', '/contact'].map(u => (
            <a key={u} href={u}>{pages[u].nav}</a>
          ))}
        </nav>
        <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav className={'menu' + (open ? ' open' : '')}>
          {Object.entries(pages).map(([u, x]) => <a key={u} href={u}>{x.nav}</a>)}
        </nav>
      </header>
      <main className={home ? 'home-main' : ''}>
        {home ? (
          <>
            {/* 1. Hero */}
            <section className="hero" onPointerMove={light}>
              <div className="sky" aria-hidden="true" />
              <div className="word" aria-hidden="true">
                {[...'MYARUX'].map((c, i) => <span key={i}>{c}</span>)}
              </div>
              <div className="title">
                <p className="chip">Packages from ₹18,000</p>
                <h1>Websites that help your <em>business grow</em></h1>
                <p>We design and build responsive, search-friendly websites that turn visitors into enquiries.</p>
                <a className="btn light" href="/contact">Get started</a>
              </div>
            </section>

            {/* 2. How it grows your business */}
            <Growth />

            {/* 3. Services */}
            <section className="wrap rows">
              <h2>What we build</h2>
              {pages['/services'].points.map(([t, d]) => (
                <a key={t} href="/services" className="reveal"><h2>{t}</h2><p>{d}</p></a>
              ))}
            </section>

            {/* 4. Packages preview */}
            <section className="wrap">
              <h2>Simple, clear packages</h2>
              <Plans />
            </section>

            {/* 5. Our Process */}
            <section className="wrap rows">
              <h2>How we work</h2>
              {pages['/process'].points.map(([t, d]) => (
                <div key={t} className="reveal"><h2>{t}</h2><p>{d}</p></div>
              ))}
            </section>
          </>
        ) : (
          <>
            <section className="page-hero">
              <div className="sky" aria-hidden="true" />
              <div className="wrap title">
                <h1>{page.h1}</h1>
                <p>{page.desc}</p>
              </div>
            </section>
            {page.points.length > 0 && (
              <section className="wrap rows">
                {page.points.map(([t, d]) => (
                  <div key={t} className="reveal"><h2>{t}</h2><p>{d}</p></div>
                ))}
              </section>
            )}
            {route === '/packages' && <Plans />}
            {route === '/contact' && <Contact />}
          </>
        )}

        {/* 6. CTA Band */}
        {route !== '/contact' && (
          <section className="band reveal">
            <h2>Ready to grow your business?</h2>
            <a className="btn accent" href="/contact">Start a project</a>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}