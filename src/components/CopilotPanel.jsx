import React, { useRef, useEffect, useState } from 'react'
import { fabric } from 'fabric'
import { useChat } from '../context/ChatContext'
import { useDrawing } from '../context/DrawingContext'
import { sendMessage } from '../services/copilotService'
import { parseDrawingCommands, executeCommand } from '../utils/commandParser'

const CopilotPanel = () => {
  const {
    messages,
    addMessage,
    isLoading,
    setIsLoading,
    inputError,
    setInputError,
  } = useChat()

  const { fabricCanvasRef } = useDrawing()
  const [inputValue, setInputValue] = useState('')
  const messagesEndRef = useRef(null)
  const [apiKey, setApiKeyInput] = useState('')
  const [isConfigured, setIsConfigured] = useState(false)

  useEffect(() => {
    // Load API key from environment
    const envKey = import.meta.env.VITE_GITHUB_COPILOT_API_KEY
    if (envKey) {
      setApiKeyInput(envKey)
      setIsConfigured(true)
    }
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleConfigureApi = () => {
    if (!apiKey.trim()) {
      setInputError('API key cannot be empty')
      return
    }
    setIsConfigured(true)
    setInputError('')
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!inputValue.trim()) return
    if (!isConfigured) {
      setInputError('API not configured')
      return
    }

    // Add user message
    addMessage(inputValue, 'user')
    setInputValue('')
    setIsLoading(true)
    setInputError('')

    try {
      // Get response from Copilot
      const response = await sendMessage(inputValue, apiKey)

      // Add assistant response
      addMessage(response, 'assistant')

      // Parse and execute drawing commands
      const commands = parseDrawingCommands(response)
      for (const command of commands) {
        if (fabricCanvasRef.current) {
          // Create a simple drawing engine interface
          const drawingEngine = {
            drawLine: (x1, y1, x2, y2, color, width) => {
              const line = new fabric.Line([x1, y1, x2, y2], {
                stroke: color,
                strokeWidth: width,
                selectable: false,
              })
              fabricCanvasRef.current.add(line)
              fabricCanvasRef.current.renderAll()
            },
            drawCircle: (x, y, radius, color, filled) => {
              const circle = new fabric.Circle({
                left: x - radius,
                top: y - radius,
                radius: radius,
                fill: filled ? color : 'transparent',
                stroke: color,
                strokeWidth: 2,
                selectable: false,
              })
              fabricCanvasRef.current.add(circle)
              fabricCanvasRef.current.renderAll()
            },
            drawRectangle: (x, y, width, height, color, filled) => {
              const rect = new fabric.Rect({
                left: x,
                top: y,
                width: width,
                height: height,
                fill: filled ? color : 'transparent',
                stroke: color,
                strokeWidth: 2,
                selectable: false,
              })
              fabricCanvasRef.current.add(rect)
              fabricCanvasRef.current.renderAll()
            },
            drawText: (x, y, text, color, fontSize) => {
              const fabricText = new fabric.Text(text, {
                left: x,
                top: y,
                fill: color,
                fontSize: fontSize,
                fontFamily: 'Arial',
                selectable: false,
              })
              fabricCanvasRef.current.add(fabricText)
              fabricCanvasRef.current.renderAll()
            },
            clear: () => {
              fabricCanvasRef.current.clear()
              fabricCanvasRef.current.renderAll()
            },
          }

          await executeCommand(command, drawingEngine)
        }
      }
    } catch (error) {
      setInputError(error.message)
      addMessage(`Error: ${error.message}`, 'assistant')
    } finally {
      setIsLoading(false)
    }
  }

  if (!isConfigured) {
    return (
      <div className="flex flex-col h-full bg-white border-l border-gray-200 p-4">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Configure Copilot</h2>
        <p className="text-sm text-gray-600 mb-4">
          Enter your GitHub Copilot API key to get started:
        </p>
        <input
          type="password"
          value={apiKey}
          onChange={(e) => setApiKeyInput(e.target.value)}
          placeholder="Enter your API key"
          className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleConfigureApi}
          className="w-full bg-blue-500 text-white py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition"
        >
          Configure
        </button>
        {inputError && (
          <p className="text-red-500 text-sm mt-2">{inputError}</p>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-full bg-white border-l border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-900">Paint Assistant</h2>
        <p className="text-xs text-gray-500 mt-1">
          Describe what you want to draw
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            <div
              className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-900'
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-200 text-gray-900 px-3 py-2 rounded-lg text-sm">
              <span className="inline-block animate-pulse">●●●</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSendMessage}
        className="p-4 border-t border-gray-200 bg-white"
      >
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Describe what to draw..."
            disabled={isLoading}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 disabled:bg-gray-400 transition"
          >
            Send
          </button>
        </div>
        {inputError && (
          <p className="text-red-500 text-xs mt-2">{inputError}</p>
        )}
      </form>
    </div>
  )
}

export default CopilotPanel
