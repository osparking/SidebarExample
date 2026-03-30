import 'bootstrap/dist/css/bootstrap.min.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ResponsiveLayout from './component/ResponsiveLayout.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ResponsiveLayout />
  </StrictMode>,
)
