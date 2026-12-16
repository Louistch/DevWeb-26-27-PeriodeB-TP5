import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css' // fichier absent du dépôt
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
