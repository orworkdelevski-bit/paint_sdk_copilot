# AI-Controlled Paint Application Plan

## Project Overview
Build a paint/canvas application with an integrated AI agent (Copilot panel) that:
- Users write natural language requests to the AI agent
- AI agent interprets and executes drawing commands on the canvas
- Features a split-screen interface: canvas on left, Copilot chat panel on right
- Maintains chat history and session management like standard AI agents

## Architecture Overview

### 1. Frontend Structure
```
├── Canvas Component (Left Panel - 60%)
│   ├── HTML5 Canvas for drawing
│   ├── Drawing toolbar (color picker, brush size, shapes, text)
│   ├── History/Undo-Redo system
│   └── Export/Save functionality
│
└── Copilot Chat Panel (Right Panel - 40%)
    ├── Chat message history
    ├── Input field for natural language commands
    ├── Session/conversation management
    └── System prompt for drawing instructions
```

### 2. Technology Stack (to be confirmed)
- **Framework**: React (recommended for component management)
- **Canvas Library**: Fabric.js or Konva.js (or vanilla Canvas API)
- **Copilot SDK**: Microsoft Copilot SDK / Azure OpenAI / GitHub Copilot
- **Build Tool**: Vite or Create React App
- **State Management**: React Context API or Zustand
- **Styling**: Tailwind CSS or styled-components

### 3. Core Components

#### A. Canvas Component
- **Drawing Engine**: Handle freehand strokes, shapes, text
- **Tool Manager**: Switch between pencil, eraser, shapes, text, color picker
- **Layer System**: Support multiple drawing layers
- **History Stack**: Undo/redo functionality
- **Export**: Save canvas as PNG/JPG

#### B. AI Command Interpreter
- **Command Parser**: Extract drawing actions from natural language
  - Examples: "Draw a red circle in the center", "Write 'Hello' in blue"
  - Action types: draw, fill, clear, erase, text, color, brushSize
- **Command Executor**: Execute parsed commands on canvas
- **Error Handling**: Handle invalid/impossible requests gracefully

#### C. Copilot Chat Panel
- **Message Display**: Show conversation history
- **Input Handler**: Handle user messages
- **Session Management**: Save/load conversation history
- **System Prompt**: Define how AI interprets drawing commands
- **Response Display**: Show AI's understanding and execution feedback

### 4. Data Flow

```
User Input (Chat)
    ↓
Copilot SDK (Process with AI)
    ↓
AI Response + Drawing Commands
    ↓
Command Parser/Executor
    ↓
Canvas Drawing Engine
    ↓
Visual Feedback to User
```

### 5. AI Drawing Commands API

The AI should be able to execute commands like:

```javascript
// Drawing commands
canvas.drawLine(x1, y1, x2, y2, color, width)
canvas.drawCircle(x, y, radius, color, filled)
canvas.drawRectangle(x, y, width, height, color, filled)
canvas.drawText(x, y, text, color, fontSize)
canvas.setBrushColor(color)
canvas.setBrushSize(size)
canvas.clear()
canvas.undo()
canvas.redo()
canvas.erase(x, y, size)
```

### 6. System Prompt Example

```
You are an AI paint assistant. Users will describe what they want to draw.
You have access to a digital canvas and drawing tools.

When a user describes what to draw:
1. Break down the request into individual drawing commands
2. Execute commands in logical order
3. Ask for clarification if needed
4. Confirm what you drew or provide feedback on execution

Available drawing commands:
- drawLine, drawCircle, drawRectangle, drawText
- setBrushColor, setBrushSize, clear, undo, redo, erase

Example: "Draw a red square" → setBrushColor('red'), drawRectangle(100, 100, 200, 200, true)
```

### 7. Feature Roadmap Phase 1 (MVP)

#### Phase 1.1: Core Setup
- [ ] Project initialization (React + Vite)
- [ ] Copilot SDK integration
- [ ] Basic UI layout (split screen)
- [ ] Canvas component with basic drawing

#### Phase 1.2: Drawing Tools
- [ ] Freehand drawing with mouse/touch
- [ ] Color picker
- [ ] Brush size selector
- [ ] Clear canvas
- [ ] Basic undo/redo

#### Phase 1.3: AI Integration
- [ ] Connect Copilot SDK
- [ ] Basic command parsing
- [ ] Execute simple drawing commands
- [ ] Display chat history

#### Phase 1.4: Refinement
- [ ] Error handling and user feedback
- [ ] Improve command interpretation
- [ ] Polish UI/UX

### 8. Phase 2 Enhancements (Post-MVP)

- Shape tools (circle, rectangle, line)
- Text tool with font selection
- Layers system
- Session persistence (save/load conversations and drawings)
- Drawing history with replay
- More complex AI drawing logic
- Touch/tablet support optimization
- Real-time collaboration (optional)
- Export drawings

### 9. Key Technical Considerations

#### Canvas Implementation
- Should canvas drawing be immediate or await AI confirmation?
- Support for smooth vector drawing vs pixel-based?
- Performance optimization for large canvases

#### AI Interaction
- Should AI describe what it's drawing before/after execution?
- How to handle ambiguous requests?
- Fallback behavior when AI can't interpret a command?

#### UI/UX
- Responsive design for different screen sizes
- Touch support for drawing
- Clear visual feedback when AI is processing
- Conversation context management

### 10. Success Metrics

- User can write "draw a red circle" and see it drawn on canvas
- Conversation history is maintained
- Multiple drawing types work (shapes, text, freehand)
- Chat panel feels like native Copilot experience
- Smooth, responsive drawing performance

## Next Steps

1. Confirm technology stack choices
2. Set up initial project structure
3. Install and configure Copilot SDK
4. Create wireframes/mockups
5. Begin Phase 1.1 implementation
