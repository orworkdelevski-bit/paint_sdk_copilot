import React, { useEffect, useRef } from 'react'
import DrawingEngine from '../services/drawingEngine'
import { useDrawing } from '../context/DrawingContext'

const CanvasPanel = () => {
  const canvasRef = useRef(null)
  const {
    brushColor,
    brushSize,
    setIsDrawing,
    fabricCanvasRef,
    saveState,
  } = useDrawing()

  useEffect(() => {
    if (!canvasRef.current) return

    // Initialize Fabric.js canvas
    const drawingEngine = new DrawingEngine(canvasRef.current)
    fabricCanvasRef.current = drawingEngine.getCanvas()

    // Set initial brush properties
    drawingEngine.setBrushColor(brushColor)
    drawingEngine.setBrushSize(brushSize)

    // Save initial state
    saveState()

    // Handle window resize
    const handleResize = () => {
      const container = canvasRef.current.parentElement
      drawingEngine.resize(container.clientWidth, container.clientHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.freeDrawingBrush.color = brushColor
    }
  }, [brushColor])

  useEffect(() => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.freeDrawingBrush.width = brushSize
    }
  }, [brushSize])

  const handleDrawingStart = () => {
    setIsDrawing(true)
  }

  const handleDrawingEnd = () => {
    setIsDrawing(false)
    saveState()
  }

  useEffect(() => {
    if (!fabricCanvasRef.current) return

    fabricCanvasRef.current.on('mouse:down', handleDrawingStart)
    fabricCanvasRef.current.on('mouse:up', handleDrawingEnd)

    return () => {
      if (fabricCanvasRef.current) {
        fabricCanvasRef.current.off('mouse:down', handleDrawingStart)
        fabricCanvasRef.current.off('mouse:up', handleDrawingEnd)
      }
    }
  }, [])

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="flex-1 flex items-center justify-center p-4 overflow-hidden">
        <div className="w-full h-full bg-white rounded-lg shadow-lg overflow-hidden">
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="w-full h-full cursor-crosshair"
          />
        </div>
      </div>
    </div>
  )
}

export default CanvasPanel
