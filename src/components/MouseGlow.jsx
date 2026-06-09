import React, { useEffect, useRef } from 'react'

export default function MouseGlow() {
  const ref = useRef()
  useEffect(() => {
    const move = (e) => {
      if (!ref.current) return
      ref.current.style.left = e.clientX + 'px'
      ref.current.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  return (
    <div ref={ref} style={{
      position: 'fixed', pointerEvents: 'none', zIndex: 0,
      width: 480, height: 480,
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(124,58,237,0.07) 0%, transparent 70%)',
      transform: 'translate(-50%,-50%)',
      transition: 'left 0.12s ease, top 0.12s ease',
    }} />
  )
}
