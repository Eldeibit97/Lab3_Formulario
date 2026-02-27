import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SimpleForm } from './components/SimpleForm.jsx'
import { Focus } from './components/Focus.jsx'
import { CallbackHook } from './components/CallbackHook.jsx'
import { Lab3 } from './components/Lab3.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Lab3></Lab3>
  </StrictMode>,
)
