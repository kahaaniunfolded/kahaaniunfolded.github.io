import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useReducedMotion'

// Section reveal: fade and rise as it scrolls into view.
// Under reduced-motion it renders plainly, already in place.
export function Reveal({
  children,
  delay = 0,
  y = 40,
  duration = 1.2,
  className,
  as = 'div',
  ...rest
}) {
  const reduced = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (reduced) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -12% 0px' }}
      transition={{ duration, delay, ease: [0.2, 0.7, 0.2, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
