import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'
import './linen.css'
import './polish.css'
import './app.css'
import './mobile.css'
import './phone.css'

// index.html writes the KEYS title first; keep it long enough to finish, then lift it.
setTimeout(() => {
  const b = document.getElementById('boot')
  b?.classList.add('off'); setTimeout(() => b?.remove(), 1100)
}, Math.max(0, 2000 - performance.now()))

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
