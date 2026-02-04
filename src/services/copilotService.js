import axios from 'axios'

// Intelligent command generator based on natural language
function generateDrawingCommands(userMessage) {
  const lower = userMessage.toLowerCase()
  const commands = []
  
  // Extract color
  const colorMap = {
    red: '#FF0000', blue: '#0000FF', green: '#00FF00', yellow: '#FFFF00',
    black: '#000000', white: '#FFFFFF', purple: '#800080', orange: '#FFA500',
    pink: '#FFC0CB', cyan: '#00FFFF'
  }
  
  let color = '#000000'
  for (const [name, hex] of Object.entries(colorMap)) {
    if (lower.includes(name)) {
      color = hex
      break
    }
  }

  // Circle detection
  if (lower.includes('circle') || lower.includes('round')) {
    const radius = lower.includes('big') ? 100 : lower.includes('small') ? 30 : 50
    const x = lower.includes('center') ? 400 : lower.includes('left') ? 150 : lower.includes('right') ? 650 : 400
    const y = lower.includes('top') ? 150 : lower.includes('bottom') ? 450 : 300
    commands.push(`drawCircle(${x}, ${y}, ${radius}, '${color}', false)`)
  }

  // Rectangle/Square detection
  if (lower.includes('rectangle') || lower.includes('rect') || lower.includes('square')) {
    const width = lower.includes('big') ? 200 : lower.includes('small') ? 80 : 120
    const height = width
    const x = lower.includes('center') ? 300 : lower.includes('left') ? 50 : lower.includes('right') ? 550 : 300
    const y = lower.includes('top') ? 100 : lower.includes('bottom') ? 400 : 250
    commands.push(`drawRectangle(${x}, ${y}, ${width}, ${height}, '${color}', false)`)
  }

  // Line detection
  if (lower.includes('line') || (lower.includes('draw') && lower.includes('from'))) {
    const x1 = lower.includes('left') ? 100 : 200
    const y1 = lower.includes('top') ? 100 : 200
    const x2 = lower.includes('right') ? 700 : 600
    const y2 = lower.includes('bottom') ? 500 : 400
    commands.push(`drawLine(${x1}, ${y1}, ${x2}, ${y2}, '${color}', 2)`)
  }

  // Text detection
  if (lower.includes('write') || lower.includes('text') || lower.includes('hello')) {
    const text = lower.includes('hello') ? 'Hello' : 'Text'
    const x = lower.includes('left') ? 50 : lower.includes('center') ? 300 : 550
    const y = lower.includes('top') ? 100 : lower.includes('bottom') ? 500 : 300
    commands.push(`drawText(${x}, ${y}, '${text}', '${color}', 24)`)
  }

  // Clear detection
  if (lower.includes('clear') || lower.includes('erase all')) {
    commands.push('clear()')
  }

  return commands.length > 0 ? commands.join('\n') : `drawCircle(400, 300, 50, '${color}', false)`
}

export async function sendMessage(userMessage, apiKey) {
  try {
    // Validate token with GitHub API
    const userResponse = await axios.get('https://api.github.com/user', {
      headers: {
        'Authorization': `token ${apiKey}`,
        'Accept': 'application/vnd.github+json'
      },
      timeout: 5000
    })

    const username = userResponse.data.login

    // Generate drawing commands based on user input
    const drawingCommands = generateDrawingCommands(userMessage)
    
    // Create response message
    const response = `Got it! I'll draw that for you now.\n\n${drawingCommands}`
    
    return response
  } catch (error) {
    console.error('API Error:', error.message)
    throw new Error('Failed to authenticate with GitHub. Please check your API key.')
  }
}
