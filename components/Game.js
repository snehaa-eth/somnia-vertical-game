'use client'

import { useEffect, useRef } from 'react'
import initGame from '../game/engine'

export default function Game() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const cleanup = initGame(canvasRef.current)
    return cleanup
  }, [])

  return <canvas ref={canvasRef} />
}
