import fs from 'node:fs'
import { render, pages } from './dist-ssr/entry-server.js'
const base = fs.readFileSync('dist/index.html', 'utf8')
const site = 'https://myarux.in'
for (const [path, p] of Object.entries(pages)) {
  const html = base
    .replace(/<title>.*?<\/title>/, () => `<title>${p.title}</title>`)
    .replace(/(name="description" content=")[^"]*/, (_, a) => a + p.desc)
    .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + p.title)
    .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + p.desc)
    .replace(/(rel="canonical" href="|property="og:url" content=")[^"]*/g, (_, a) => a + site + path)
    .replace('</head>', () => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...(path === '/' ? [] : [[p.nav, path]])].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site + u })) },
      ...(path === '/faq' ? [{ '@type': 'FAQPage', mainEntity: p.points.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] : [])] })}</script></head>`)
    .replace('<!--app-->', () => render(path))
  fs.writeFileSync(`dist${path === '/' ? '/index' : path}.html`, html)
}
const urls = [...Object.keys(pages), '/privacy'].map(u => `<url><loc>${site}${u}</loc></url>`).join('')
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`)
