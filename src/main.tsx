import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './brands/fontsources.ts'
import './tokens/base.css'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
