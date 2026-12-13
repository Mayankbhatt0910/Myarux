import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'
const el = document.getElementById('root')
const path = location.pathname.replace(/(index)?\.html$/, '').replace(/(.)\/$/, '$1') || '/'
el.firstElementChild ? hydrateRoot(el, <App path={path} />) : createRoot(el).render(<App path={path} />)
