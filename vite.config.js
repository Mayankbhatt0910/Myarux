import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins:[react()], ssr:{noExternal:['gsap']}, server:{proxy:{'/api':'http://localhost:3000'}} })
