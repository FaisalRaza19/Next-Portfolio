'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function SectionWrapper({children,className = '',id,}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`section-wrapper ${className}`}
      id={id}
    >
      {children}
    </motion.section>
  )
}
