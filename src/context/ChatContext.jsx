import React, { createContext, useContext, useState } from 'react'

const ChatContext = createContext()

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([
    {
      id: '0',
      role: 'assistant',
      content: 'Hello! I\'m your AI painting assistant. Describe what you\'d like to draw, and I\'ll help bring it to life on the canvas.',
      timestamp: new Date(),
    },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [inputError, setInputError] = useState('')

  const addMessage = (content, role = 'user') => {
    const newMessage = {
      id: `${Date.now()}`,
      role,
      content,
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, newMessage])
    return newMessage
  }

  const updateLastMessage = (content) => {
    setMessages((prev) => {
      const updated = [...prev]
      updated[updated.length - 1].content = content
      return updated
    })
  }

  const clearChat = () => {
    setMessages([
      {
        id: '0',
        role: 'assistant',
        content: 'Hello! I\'m your AI painting assistant. Describe what you\'d like to draw, and I\'ll help bring it to life on the canvas.',
        timestamp: new Date(),
      },
    ])
  }

  const value = {
    messages,
    setMessages,
    addMessage,
    updateLastMessage,
    clearChat,
    isLoading,
    setIsLoading,
    inputError,
    setInputError,
  }

  return (
    <ChatContext.Provider value={value}>
      {children}
    </ChatContext.Provider>
  )
}

export const useChat = () => {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within ChatProvider')
  }
  return context
}
