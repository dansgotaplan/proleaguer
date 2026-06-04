import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // Framework styles
import App from './App.jsx' // Your main component

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
