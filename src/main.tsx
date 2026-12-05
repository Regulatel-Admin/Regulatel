/**
 * Portal REGULATEL
 * Versión inicial desarrollada por Diego Cuervo
 * Analista de Relaciones Internacionales – INDOTEL
 * Correo institucional: dcuervo@indotel.gob.do
 * Estructura funcional, curaduría institucional y propuesta visual del portal
 * 2026
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import './i18n'
import App from './App.tsx'
import { installBlobImageFallback } from './lib/blobImageFallback'

installBlobImageFallback()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
