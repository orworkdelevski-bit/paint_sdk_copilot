import React from 'react'
import { DrawingProvider } from './context/DrawingContext'
import { ChatProvider } from './context/ChatContext'
import CanvasPanel from './components/CanvasPanel'
import CopilotPanel from './components/CopilotPanel'
import Toolbar from './components/Toolbar'

function App() {
  return (
    <DrawingProvider>
      <ChatProvider>
        <div className="flex flex-col w-full h-screen bg-gray-100">
          {/* Toolbar */}
          <Toolbar />

          {/* Main Content - Split View */}
          <div className="flex flex-1 overflow-hidden">
            {/* Canvas Panel (60%) */}
            <div className="w-3/5 overflow-hidden">
              <CanvasPanel />
            </div>

            {/* Copilot Panel (40%) */}
            <div className="w-2/5 overflow-hidden shadow-lg">
              <CopilotPanel />
            </div>
          </div>
        </div>
      </ChatProvider>
    </DrawingProvider>
  )
}

export default App
