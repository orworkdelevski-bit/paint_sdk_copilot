import React, { createContext, useContext, useState, useRef } from 'react'

const DrawingContext = createContext()

export const DrawingProvider = ({ children }) => {
  const [brushColor, setBrushColor] = useState('#000000')
  const [brushSize, setBrushSize] = useState(2)
  const [isDrawing, setIsDrawing] = useState(false)
  const canvasRef = useRef(null)
  const fabricCanvasRef = useRef(null)
  const [history, setHistory] = useState([])
  const [historyStep, setHistoryStep] = useState(-1)

  const saveState = () => {
    if (fabricCanvasRef.current) {
      const json = fabricCanvasRef.current.toJSON()
      const newHistory = history.slice(0, historyStep + 1)
      newHistory.push(json)
      setHistory(newHistory)
      setHistoryStep(newHistory.length - 1)
    }
  }

  const undo = () => {
    if (historyStep > 0 && fabricCanvasRef.current) {
      const prevStep = historyStep - 1
      fabricCanvasRef.current.loadFromJSON(history[prevStep], () => {
        fabricCanvasRef.current.renderAll()
        setHistoryStep(prevStep)
      })
    }
  }

  const redo = () => {
    if (historyStep < history.length - 1 && fabricCanvasRef.current) {
      const nextStep = historyStep + 1
      fabricCanvasRef.current.loadFromJSON(history[nextStep], () => {
        fabricCanvasRef.current.renderAll()
        setHistoryStep(nextStep)
      })
    }
  }

  const clear = () => {
    if (fabricCanvasRef.current) {
      fabricCanvasRef.current.clear()
      saveState()
    }
  }

  const value = {
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    isDrawing,
    setIsDrawing,
    canvasRef,
    fabricCanvasRef,
    history,
    historyStep,
    saveState,
    undo,
    redo,
    clear,
  }

  return (
    <DrawingContext.Provider value={value}>
      {children}
    </DrawingContext.Provider>
  )
}

export const useDrawing = () => {
  const context = useContext(DrawingContext)
  if (!context) {
    throw new Error('useDrawing must be used within DrawingProvider')
  }
  return context
}
