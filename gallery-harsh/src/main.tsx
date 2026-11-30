import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import '@fontsource-variable/vazirmatn'
import '@fontsource/estedad/400.css'
import '@fontsource/estedad/500.css'
import '@fontsource/estedad/600.css'
import '@fontsource/mirza/400.css'

import './styles/base.css'
import './styles/home.css'
import './styles/pages.css'

import App from './App'

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
