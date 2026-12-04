import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/cormorant-garamond/latin-400.css'
import '@fontsource/cormorant-garamond/latin-400-italic.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import './index.css'
import App from './App'

let mounted = false
let forceRemoved = false

const hideBoot = () => {
  const boot = document.getElementById('boot')
  if (boot) {
    boot.style.transition = 'opacity 0.6s ease-out'
    boot.style.opacity = '0'
    setTimeout(() => {
      boot.style.display = 'none'
    }, 700)
  }
}

const mountApp = () => {
  if (mounted) return
  mounted = true

  const root = document.getElementById('root')
  if (!root) {
    console.error('Elemento #root não encontrado')
    hideBoot()
    return
  }

  try {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
    hideBoot()
  } catch (err) {
    console.error('Erro ao montar o React:', err)
    // Se o React falhar, pelo menos remove o boot para não ficar tela branca/marrom
    hideBoot()
  }
}

// Timeout absoluto: nunca deixa o boot preso na tela por mais de 5 segundos
const ABSOLUTE_TIMEOUT = 5000

window.addEventListener('DOMContentLoaded', () => {
  // Se ainda não montou depois de 5s, força a remoção do boot e tenta montar de novo
  const safetyTimer = window.setTimeout(() => {
    if (!mounted && !forceRemoved) {
      forceRemoved = true
      hideBoot()
      mountApp()
    }
  }, ABSOLUTE_TIMEOUT)

  // Limpa o timer de segurança assim que montar com sucesso
  ;(window as any).__safetyTimer = safetyTimer
})

const paintBootThenMount = () => {
  if (mounted) return
  mounted = true

  const root = document.getElementById('root')
  if (!root) {
    console.error('Elemento #root não encontrado')
    hideBoot()
    return
  }

  try {
    createRoot(root).render(
      <StrictMode>
        <App />
      </StrictMode>,
    )
    hideBoot()
  } catch (err) {
    console.error('Erro ao montar o React:', err)
    hideBoot()
  }
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (reduceMotion) {
  paintBootThenMount()
} else {
  const bootImage = document.querySelector('#boot img') as HTMLImageElement | null
  if (bootImage) {
    bootImage.decode().then(paintBootThenMount).catch(() => {
      paintBootThenMount()
    })
  } else {
    paintBootThenMount()
  }
}

// Fallback final: se nada funcionou, remove o boot após 10 segundos
window.setTimeout(() => {
  if (!mounted) {
    hideBoot()
  }
}, 10000)
