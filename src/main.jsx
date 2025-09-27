import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AppLayoutProvider } from './components/AppLayoutProvider.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppLayoutProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppLayoutProvider>
  </React.StrictMode>
)
