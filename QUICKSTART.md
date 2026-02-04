# Quick Start Guide

## Running the Application

### 1. Start Development Server
```bash
cd /Users/corphd/Desktop/Or\ codes\ projects/paint_sdk_copilot
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Open `http://localhost:5173` in your browser.

## First Time Setup

### Step 1: Configure API Key
1. The app will display an API configuration screen
2. Get your GitHub Copilot API key from: https://github.com/settings/tokens
3. Create a new token with appropriate scopes
4. Paste the token into the "Enter your API key" field
5. Click "Configure" button

### Step 2: Try Drawing with AI
Example commands to test:
- "Draw a red circle in the center"
- "Write 'Hello' in blue text at the top"
- "Create a green rectangle in the bottom right"
- "Draw a black line from top-left to bottom-right"

### Step 3: Manual Drawing
1. Use the **Color Picker** to select colors
2. Adjust the **Size Slider** for brush thickness
3. Draw directly on the white canvas
4. Use **Undo/Redo** buttons to correct mistakes
5. Click **Clear** to reset

## Key Features

| Feature | How to Use |
|---------|-----------|
| Color Selection | Click the color swatch in toolbar |
| Brush Size | Drag the "Size" slider (1-50px) |
| Draw | Click and drag on canvas |
| Undo | Click "↶ Undo" button |
| Redo | Click "↷ Redo" button |
| Clear Canvas | Click "🗑 Clear" button |
| AI Commands | Type in the "Describe what to draw..." input |

## Project Files You'll Need to Know

| File | Purpose |
|------|---------|
| `src/components/CanvasPanel.jsx` | Canvas drawing interface |
| `src/components/CopilotPanel.jsx` | Chat with AI |
| `src/components/Toolbar.jsx` | Drawing tools |
| `src/services/copilotService.js` | API integration |
| `src/utils/commandParser.js` | Parses AI responses |
| `src/App.jsx` | Main app structure |

## Common Issues & Solutions

### "API not configured" error
- Make sure you entered your API key in the configuration screen
- Check that the key is pasted correctly (no extra spaces)

### Canvas is blank
- Try refreshing the page (Ctrl+R or Cmd+R)
- Clear your browser cache
- Check browser console for errors (F12)

### AI commands not drawing
- Verify in browser console that commands are being parsed
- Check the chat message to see what AI returned
- Ensure coordinates are reasonable (canvas is ~800x600)

### Build or install errors
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then reinstall
- Make sure you have Node.js 16+ installed

## Testing Checklist

- [ ] Server starts without errors
- [ ] Can draw freehand on canvas
- [ ] Color picker works
- [ ] Brush size slider works
- [ ] Undo/Redo work
- [ ] Clear button works
- [ ] Can enter API key
- [ ] Can send chat message
- [ ] AI responds with drawing commands

## Next Steps

1. Read the full [README.md](README.md) for detailed documentation
2. Check [IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md) for architecture details
3. Customize the system prompt in `src/services/copilotService.js`
4. Add new drawing commands as needed
5. Deploy to production when ready

## Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for lint issues
npm run lint
```

## Support

For detailed information:
- Canvas drawing: See `src/services/drawingEngine.js`
- AI integration: See `src/services/copilotService.js`
- Command parsing: See `src/utils/commandParser.js`
- State management: See `src/context/`
