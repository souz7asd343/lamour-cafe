import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { WhatsApp } from './Icons'
import { DEFAULT_RESERVATION_MESSAGE, whatsappLink } from '../data/site'

export function WhatsAppFloat() {
  const { scrollYProgress } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setVisible(value > 0.3)
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="whatsapp-float"
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.92 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="whatsapp-float__label">Reservar mesa</span>
          <a
            className="whatsapp-float__btn"
            href={whatsappLink(DEFAULT_RESERVATION_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Reservar mesa pelo WhatsApp"
            data-cursor=""
          >
            <WhatsApp />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
