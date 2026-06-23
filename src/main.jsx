import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import { ListaNotas } from './components/ListaNotas'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ListaNotas></ListaNotas>
  </StrictMode>,
)
