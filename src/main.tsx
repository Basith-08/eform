import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App'
import './index.css'
import { useAuthStore } from './store/auth-store'
import { useThemeStore } from './store/theme-store'

useAuthStore.getState().restore()
useThemeStore.getState().initialize()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
