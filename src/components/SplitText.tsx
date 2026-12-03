import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../lib/cn'

type SplitTextProps = {
  text: string
  className?: string
  delay?: number
  stagger?: number
  mode?: 'mount' | 'view'
  as?: 'span' | 'div'
}

export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.07,
  mode = 'view',
  as = 'span',
}: SplitTextProps) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  const Tag = as === 'div' ? motion.div : motion.span
  const animationProps =
    mode === 'mount'
      ? { animate: reduce ? undefined : 'visible' }
      : { whileInView: reduce ? undefined : 'visible', viewport: { once: true, amount: 0.4 } }

  return (
    <Tag
      className={cn('inline', className)}
      initial={reduce ? false : 'hidden'}
      {...animationProps}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden pb-[0.12em] align-bottom"
            style={{ marginBottom: '-0.12em' }}
          >
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '112%', rotate: 1.5 },
                visible: { y: '0%', rotate: 0 },
              }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {word}
              {index < words.length - 1 ? '\u00A0' : ''}
            </motion.span>
          </span>
        ))}
      </span>
    </Tag>
  )
}
