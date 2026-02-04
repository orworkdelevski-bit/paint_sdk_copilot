# Paint SDK Copilot

An AI-powered paint application with an integrated Copilot agent. Users write natural language requests, and the AI interprets and executes drawing commands on the canvas.

## Features

- **Split-Screen Interface**: Canvas (60%) and Copilot Chat Panel (40%)
- **AI-Powered Drawing**: Natural language commands to create drawings
- **Drawing Tools**: Color picker, brush size, shapes (circle, rectangle, line), text
- **History Management**: Undo/Redo functionality
- **Chat History**: Persistent conversation with the AI assistant
- **Session Management**: Save and load conversations

## Tech Stack

- **Frontend**: React 18 with Vite
- **Canvas**: Fabric.js 5.3
- **Styling**: Tailwind CSS
- **State Management**: React Context API
- **AI**: GitHub Copilot API
- **HTTP Client**: Axios

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── CanvasPanel.jsx      # Main canvas component
│   │   ├── CopilotPanel.jsx     # Chat interface
│   │   └── Toolbar.jsx          # Drawing tools toolbar
│   ├── context/
│   │   ├── DrawingContext.jsx   # Canvas drawing state
│   │   └── ChatContext.jsx      # Chat state management
│   ├── services/
│   │   ├── drawingEngine.js     # Fabric.js wrapper
│   │   └── copilotService.js    # API integration
│   ├── utils/
│   │   └── commandParser.js     # Parse AI responses to commands
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Tailwind styles
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── index.html
```

## Installation

1. **Clone the repository** (if applicable)
   ```bash
   cd paint_sdk_copilot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**
   - Get your GitHub Copilot API key from [GitHub](https://github.com/settings/tokens)
   - Launch the app and enter your API key in the configuration screen
   - The API key is stored locally in `localStorage`

## Usage

### Development

```bash
npm run dev
```

This starts the development server at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Use the Application

1. **Configure API**: Enter your GitHub Copilot API key when first launching the app
2. **Draw with AI**: Type natural language descriptions in the chat panel:
   - "Draw a red circle in the center"
   - "Write 'Hello' in blue text"
   - "Draw a green rectangle at the top"
3. **Manual Drawing**: Use the toolbar to:
   - Select colors with the color picker
   - Adjust brush size with the slider
   - Undo/Redo previous actions
   - Clear the canvas

## AI Drawing Commands

The system recognizes these drawing commands from AI responses:

```javascript
drawLine(x1, y1, x2, y2, '#color', width)
drawCircle(x, y, radius, '#color', filled)
drawRectangle(x, y, width, height, '#color', filled)
drawText(x, y, 'text', '#color', fontSize)
clear()
```

## Roadmap (Phase 1 Complete)

### ✅ Phase 1: MVP
- [x] Project initialization with React + Vite
- [x] Copilot SDK integration (basic setup)
- [x] UI layout (split screen)
- [x] Canvas component with Fabric.js
- [x] Drawing tools (color, brush size)
- [x] Undo/Redo/Clear
- [x] AI command parsing and execution
- [x] Chat history display

### 📋 Phase 2: Enhancements
- [ ] Advanced shape tools with UI
- [ ] Text tool with font selection
- [ ] Layer system
- [ ] Session persistence (save drawings)
- [ ] Drawing history with replay
- [ ] Touch/tablet support
- [ ] Export drawings (PNG/JPG)
- [ ] Real-time collaboration

## Configuration

### Environment Variables (Optional)

Create a `.env.local` file:

```env
VITE_COPILOT_API_KEY=your_api_key_here
```

Note: API key can also be configured through the UI.

## Troubleshooting

### API Configuration Issues
- Ensure your GitHub Copilot API key is valid
- Check that the API key is correctly copied without extra spaces
- Verify your network connection

### Canvas Not Displaying
- Clear browser cache and reload
- Check browser console for errors (F12)
- Verify Fabric.js is properly loaded

### AI Commands Not Executing
- Check browser console for parsing errors
- Ensure AI response contains properly formatted commands
- Verify coordinates are within canvas bounds

## Development

### Adding New Drawing Commands

1. Update [commandParser.js](src/utils/commandParser.js) with new regex pattern
2. Add corresponding method in [drawingEngine.js](src/services/drawingEngine.js)
3. Update the system prompt in [copilotService.js](src/services/copilotService.js)

### Modifying the System Prompt

Edit the `SYSTEM_PROMPT` in [src/services/copilotService.js](src/services/copilotService.js) to change how the AI interprets drawing requests.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

