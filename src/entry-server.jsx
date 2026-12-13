import { renderToString } from 'react-dom/server'
import App from './App'
export { pages } from './pages'
export const render = path => renderToString(<App path={path} />)
