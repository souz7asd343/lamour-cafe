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

const root = document.getElementById('root')

if (!root) {
  throw new Error('Elemento #root não encontrado')
}

const bootImage = root.querySelector<HTMLImageElement>('#boot img')

let mounted = false

const paintBootThenMount = () => {
  if (mounted) return
  mounted = true
  // Two frames: the first lets the branded boot image paint, the second mounts React.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      createRoot(root).render(
        <StrictMode>
          <App />
        </StrictMode>,
      )
    })
  })
}

// Never leave the branded splash on screen if image decoding stalls.
window.setTimeout(paintBootThenMount, 3000)

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

if (reduceMotion) {
  paintBootThenMount()
} else if (bootImage) {
  bootImage.decode().then(paintBootThenMount).catch(paintBootThenMount)
} else {
  paintBootThenMount()
}
