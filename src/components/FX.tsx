'use client'

import { motion, easeInOut } from 'framer-motion'
import { useRef } from 'react'

type AnimationProps = {
  delay?: number // seconds
}

export const variants = {
  appear: ({ delay = 0 }: AnimationProps) => ({
    visible: {
      opacity: [0.6, 1],
      transition: {
        duration: 1.5,
        delay,
      },
    },
    hidden: {
      opacity: 0.6,
    },
  }),
  tilt: () => ({}),
  motion: ({ delay = 0 }: AnimationProps) => ({
    hidden: {
      y: 50,
    },
    visible: {
      y: 0,
      transition: {
        type: 'tween',
        ease: easeInOut,
        duration: 0.5,
        delay,
      },
    },
  }),
  glow: () => ({}),
}

export interface Props {
  children: React.ReactNode
  type?: 'appear' | 'tilt' | 'motion' | 'glow'
  delay?: number
  once?: boolean
}

const FX: React.FC<Props> = ({ type = 'appear', delay, once = false, ...props }) => {
  const ref = useRef<HTMLDivElement>(null)

  return (
    <motion.div
      ref={ref}
      variants={variants[type]({ delay })}
      initial="hidden"
      whileInView="visible"
      viewport={{ once }}
      style={{ position: 'relative' }}
    >
      {props.children}
    </motion.div>
  )
}

export default FX
