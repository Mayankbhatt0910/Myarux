import { useEffect, useState } from 'react'

const WEATHER = 'https://api.open-meteo.com/v1/forecast?latitude=28.61&longitude=77.21&current=temperature_2m'

export default function Footer() {
  const [time, setTime] = useState('')
  const [temp, setTemp] = useState(null)

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 15000)
    fetch(WEATHER)
      .then(r => r.json())
      .then(d => {
        if (typeof d?.current?.temperature_2m === 'number') {
          setTemp(Math.round(d.current.temperature_2m))
        }
      })
      .catch(() => {})
    return () => clearInterval(id)
  }, [])

  return (
    <footer>
      <div className="panel">
        <div className="cols">
          <div className="brand-col">
            <p className="tagline">Myarux is a website development agency helping businesses grow online</p>
            <small className="brand-meta">Based in Indore · Serving clients across India</small>
          </div>

          <nav aria-label="Services">
            <h3>Services</h3>
            <div className="footer-links">
              <a href="/services">All services</a>
              <a href="/web-design">Web design</a>
              <a href="/seo">SEO</a>
              <a href="/online-stores">Online stores</a>
            </div>
          </nav>

          <nav aria-label="Company">
            <h3>Company</h3>
            <div className="footer-links">
              <a href="/about">About</a>
              <a href="/packages">Packages</a>
              <a href="/process">Process</a>
              <a href="/faq">FAQ</a>
              <a href="/contact">Contact</a>
            </div>
          </nav>

          <div className="cta">
            <a href="/contact" className="call">Call Myarux <i>↗</i></a>
            <small>Let’s work together</small>
            <hr />
            <a href="/packages">Packages <i>↗</i></a>
            <small>From ₹18,000</small>
          </div>
        </div>
       <svg className="mark" viewBox="0 0 1000 280" role="img" aria-label="Myarux">
  <text x="500" y="210" textAnchor="middle">Myarux</text>
</svg>
      </div>
      <div className="bar">
        <span>Myarux ©2025 · <a href="/privacy">Privacy Policy</a></span>
        <span>India &nbsp; {time} &nbsp; {temp !== null && `${temp}°C ☁`}</span>
      </div>
    </footer>
  )
}