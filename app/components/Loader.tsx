'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function Loader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[1000] bg-primary flex flex-col items-center justify-center text-white"
        >
          <div className="absolute inset-0 diamond-bg opacity-20"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center relative z-10"
          >
            <span className="text-2xl md:text-4xl font-serif tracking-[0.2em] md:tracking-[0.3em] uppercase mb-6 text-center whitespace-nowrap">National Interiors</span>
            <div className="w-32 h-[1px] bg-white/20 mb-6 relative overflow-hidden">
              <motion.div 
                initial={{ left: '-100%' }}
                animate={{ left: '100%' }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-accent"
              />
            </div>
            <span className="text-[10px] tracking-[0.6em] uppercase opacity-50 font-bold">Architectural Precision</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
