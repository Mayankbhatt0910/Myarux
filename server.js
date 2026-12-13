import express from 'express'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import nodemailer from 'nodemailer'
import { DatabaseSync } from 'node:sqlite'
import { timingSafeEqual, createHash } from 'node:crypto'

const {
  PORT = 3000,
  ADMIN_PASSWORD = '',
  TRUST_PROXY,
  SMTP_HOST,
  SMTP_PORT = '465',
  SMTP_USER,
  SMTP_PASS,
  NOTIFY_TO
} = process.env

const FIELDS = ['name', 'business', 'email', 'phone', 'package', 'type', 'timeline', 'domain', 'message']
const db = new DatabaseSync('leads.db')
db.exec('CREATE TABLE IF NOT EXISTS leads(id INTEGER PRIMARY KEY,created TEXT DEFAULT CURRENT_TIMESTAMP)')
const have = db.prepare('PRAGMA table_info(leads)').all().map(c => c.name)
for (const f of FIELDS) if (!have.includes(f)) db.exec(`ALTER TABLE leads ADD COLUMN ${f} TEXT`)

const smtpPort = Number(SMTP_PORT) || 465
const mail = SMTP_HOST
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    })
  : null

if (!mail) console.warn('SMTP is OFF: set SMTP_HOST, SMTP_USER, SMTP_PASS in .env (leads will still save to leads.db)')
if (ADMIN_PASSWORD.length < 12) console.warn('Admin page is OFF: set ADMIN_PASSWORD with 12+ characters in .env')

const app = express()
app.set('trust proxy', TRUST_PROXY ? 1 : false)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      imgSrc: ["'self'", 'data:', 'blob:'],
      connectSrc: ["'self'", 'https://api.open-meteo.com'],
      upgradeInsecureRequests: null
    }
  }
}))
app.use(express.json({ limit: '10kb' }))

const limit = (max, extra) => rateLimit({ windowMs: 15 * 60 * 1000, limit: max, ...extra })
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)
const hash = s => createHash('sha256').update(s).digest()

function adminEmailHtml(d) {
  const rows = FIELDS.filter(k => d[k]).map(k => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #d5dfe0;font-weight:600;text-transform:capitalize;color:#0F4650;width:140px">${k}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #d5dfe0;color:#0E2A35">${esc(d[k]).replace(/\n/g, '<br>')}</td>
    </tr>`).join('')

  return `
  <div style="background:#F7F8F7;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#0E2A35">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d5dfe0;border-radius:16px;overflow:hidden">
      <div style="background:#0E2A35;color:#ffffff;padding:24px 28px">
        <div style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.8">myarux · New Lead</div>
        <h1 style="margin:6px 0 0;font-size:22px;font-weight:600">${esc(d.name)} — ${esc(d.package)}</h1>
      </div>
      <div style="padding:20px 28px">
        <table style="width:100%;border-collapse:collapse;font-size:14px">${rows}</table>
        <div style="margin-top:24px">
          <a href="mailto:${esc(d.email)}" style="display:inline-block;background:#0F4650;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:99px;font-weight:600;font-size:14px">Reply to ${esc(d.name)}</a>
        </div>
      </div>
    </div>
  </div>`
}

function clientAutoReplyHtml(d) {
  return `
  <div style="background:#F7F8F7;padding:32px 16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#0E2A35">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #d5dfe0;border-radius:16px;overflow:hidden">
      <div style="background:linear-gradient(135deg,#0F4650,#0E2A35);color:#ffffff;padding:28px">
        <div style="font-size:20px;font-weight:700;letter-spacing:-.02em">myarux</div>
        <h1 style="margin:12px 0 0;font-size:24px;font-weight:600">We’ve received your enquiry</h1>
      </div>
      <div style="padding:28px;font-size:15px;line-height:1.6">
        <p style="margin:0 0 16px">Hi ${esc(d.name)},</p>
        <p style="margin:0 0 16px">Thank you for reaching out to <strong>myarux</strong>. We have received your project details and will get back to you within 24 hours.</p>
        <div style="background:#edf2f2;border-radius:12px;padding:16px 20px;margin:20px 0;font-size:14px">
          <div style="margin-bottom:6px"><strong>Package:</strong> ${esc(d.package)}</div>
          ${d.type ? `<div style="margin-bottom:6px"><strong>Website type:</strong> ${esc(d.type)}</div>` : ''}
          ${d.timeline ? `<div><strong>Timeline:</strong> ${esc(d.timeline)}</div>` : ''}
        </div>
        <p style="margin:0 0 20px">If you have any extra details or reference links to share, just reply directly to this email.</p>
        <p style="margin:0;color:#4b656b">Best regards,<br><strong style="color:#0E2A35">Team myarux</strong><br><a href="https://myarux.in" style="color:#0F4650;text-decoration:none">myarux.in</a></p>
      </div>
    </div>
  </div>`
}

app.get('/api/health', (req, res) => {
  res.json({ ok: true, db: true, smtpConfigured: Boolean(mail) })
})

app.post('/api/leads', limit(5), (req, res) => {
  const f = k => String(req.body?.[k] ?? '').trim().slice(0, k === 'message' ? 2000 : 150)
  if (f('website')) return res.json({ ok: true })
  const d = Object.fromEntries(FIELDS.map(k => [k, f(k)]))
  if (
    !d.name ||
    !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(d.email) ||
    !/^\+?[\d\s-]{8,15}$/.test(d.phone) ||
    !['Starter', 'Growth', 'Scale', 'Not sure'].includes(d.package)
  ) {
    return res.status(400).json({ error: 'Check your name, email, phone and package.' })
  }

  db.prepare(`INSERT INTO leads(${FIELDS}) VALUES(${FIELDS.map(() => '?')})`).run(...FIELDS.map(k => d[k]))

  if (mail) {
    mail.sendMail({
      from: `"myarux Website" <${SMTP_USER}>`,
      to: NOTIFY_TO || SMTP_USER,
      replyTo: d.email,
      subject: `New myarux enquiry (${d.package}) — ${d.name}`,
      text: FIELDS.map(k => `${k}: ${d[k]}`).join('\n'),
      html: adminEmailHtml(d)
    }).catch(e => console.error('Admin mail error:', e.message))

    mail.sendMail({
      from: `"myarux" <${SMTP_USER}>`,
      to: d.email,
      replyTo: NOTIFY_TO || SMTP_USER,
      subject: 'We received your enquiry | myarux',
      text: `Hi ${d.name},\n\nThank you for contacting myarux. We received your enquiry for the ${d.package} package and will get back to you within 24 hours.\n\nBest regards,\nTeam myarux\nhttps://myarux.in`,
      html: clientAutoReplyHtml(d)
    }).catch(e => console.error('Client auto-reply error:', e.message))
  }

  res.json({ ok: true })
})

app.get('/admin', limit(10, { skipSuccessfulRequests: true }), (req, res) => {
  const raw = Buffer.from((req.headers.authorization || '').split(' ')[1] || '', 'base64').toString()
  if (ADMIN_PASSWORD.length < 12 || !timingSafeEqual(hash(raw.slice(raw.indexOf(':') + 1)), hash(ADMIN_PASSWORD))) {
    return res.set('WWW-Authenticate', 'Basic realm="myarux"').sendStatus(401)
  }
  const cols = ['created', ...FIELDS]
  const rows = db.prepare('SELECT * FROM leads ORDER BY id DESC').all()
  res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' }).send(
    `<!doctype html><meta name="viewport" content="width=device-width"><title>Enquiries</title><style>body{font-family:system-ui;background:#f7f8f7;color:#0e2a35}table{border-collapse:collapse}td,th{border:1px solid #ccd6d8;padding:8px;text-align:left;vertical-align:top}div{overflow:auto}</style><h1>Enquiries (${rows.length})</h1><p>Times are UTC.</p><div><table><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${cols.map(c => `<td>${esc(r[c])}</td>`).join('')}</tr>`).join('')}</table></div>`
  )
})

app.use(express.static('dist', { extensions: ['html'] }))
app.use((req, res) => res.status(404).set('X-Robots-Tag', 'noindex').send('Page not found. <a href="/">Go home</a>'))
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: 'Request failed' }))

app.listen(PORT, () => console.log('http://localhost:' + PORT))