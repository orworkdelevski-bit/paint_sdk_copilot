import React from 'react'
import { useDrawing } from '../context/DrawingContext'

const Toolbar = () => {
  const {
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    undo,
    redo,
    clear,
    historyStep,
    history,
  } = useDrawing()

  return (
    <div className="flex items-center gap-4 p-4 bg-white border-b border-gray-200">
      {/* Color Picker */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-700">Color:</label>
        <input
          type="color"
          value={brushColor}
          onChange={(e) => setBrushColor(e.target.value)}
          className="w-10 h-10 rounded cursor-pointer border border-gray-300"
        />
      </div>

      {/* Brush Size */}
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-gray-700">Size:</label>
        <input
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => setBrushSize(parseInt(e.target.value))}
          className="w-32 cursor-pointer"
        />
        <span className="text-xs text-gray-500 w-8">{brushSize}</span>
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-gray-200"></div>

      {/* Undo Button */}
      <button
        onClick={undo}
        disabled={historyStep <= 0}
        className="px-3 py-2 bg-gray-100 text-gray-700 rounded text-sm font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
        title="Undo (Ctrl+Z)"
      >
        ↶ Undo
      </button>

      {/* Redo Button */}
      <button
        onClick={redo}
        disabled={historyStep >= history.length - 1}
        className="px-3 py-2 bg-gray-100 text-gray-700 rounded text-sm font-medium hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition"
        title="Redo (Ctrl+Y)"
      >
        ↷ Redo
      </button>

      {/* Divider */}
      <div className="w-px h-6 bg-gray-200"></div>

      {/* Clear Button */}
      <button
        onClick={() => {
          if (window.confirm('Are you sure you want to clear the canvas?')) {
            clear()
          }
        }}
        className="px-3 py-2 bg-red-100 text-red-600 rounded text-sm font-medium hover:bg-red-200 transition"
      >
        🗑 Clear
      </button>
    </div>
  )
}

export default Toolbar
