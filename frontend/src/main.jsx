import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/cyberpunk/cyberpunk.css'
import bgUrl from './assets/cyberpunk/blackwall-bg-2560x1440.png'
import './index.css'
import App from './App.jsx'

document.documentElement.style.setProperty('--app-bg-image', `url(${bgUrl})`);

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.dataset.theme = savedTheme;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
