import React, { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: `${pct}%`, height: 3, background: 'linear-gradient(90deg,#00c6ff,#7c3aed)', zIndex: 9999, transition: 'width 0.1s linear', borderRadius: '0 2px 2px 0' }} />
  )
}
