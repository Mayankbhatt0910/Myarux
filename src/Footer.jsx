import { useEffect, useState } from 'react'
import { FaXTwitter, FaInstagram, FaDribbble, FaYoutube, FaFigma } from 'react-icons/fa6'

const social = [
  [FaXTwitter, 'https://x.com/myarux', '#000'],
  [FaInstagram, 'https://instagram.com/myarux', '#c13584'],
  [FaDribbble, 'https://dribbble.com/myarux', '#ea4c89'],
  [FaYoutube, 'https://youtube.com/@myarux', '#f00'],
  [FaFigma, 'https://figma.com/@myarux', '#a259ff']
]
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
          <p className="tagline">myarux is a website development agency helping businesses grow online</p>
          <nav aria-label="Explore">
            <h3>Explore</h3>
            <div className="footer-links">
              <a href="/about">About</a>
              <a href="/services">Services</a>
              <a href="/web-design">Web design</a>
              <a href="/seo">SEO</a>
              <a href="/online-stores">Online stores</a>
              <a href="/packages">Packages</a>
              <a href="/process">Process</a>
              <a href="/faq">FAQ</a>
              <a href="/contact">Contact</a>
            </div>
          </nav>
          <div>
            <h3>Follow us</h3>
            <div className="pills">
              {social.map(([Icon, url, color]) => (
                <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={url}>
                  <Icon color={color} />@myarux
                </a>
              ))}
            </div>
          </div>
          <div className="cta">
            <a href="/contact" className="call">Call myarux <i>↗</i></a>
            <small>Let’s work together</small>
            <hr />
            <a href="/packages">Packages <i>↗</i></a>
            <small>From ₹18,000</small>
          </div>
        </div>
        <svg className="mark" viewBox="0 0 1000 210" role="img" aria-label="myarux">
          <text x="0" y="190" textLength="1000" lengthAdjust="spacingAndGlyphs">myarux</text>
        </svg>
      </div>
      <div className="bar">
        <span>myarux ©2026 · <a href="/privacy">Privacy Policy</a></span>
        <span>India &nbsp; {time} &nbsp; {temp !== null && `${temp}°C ☁`}</span>
      </div>
    </footer>
  )
}