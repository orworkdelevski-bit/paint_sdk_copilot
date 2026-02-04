export const parseDrawingCommands = (text) => {
  const commands = []

  // Pattern for drawLine: drawLine(x1, y1, x2, y2, '#color', width)
  const lineRegex = /drawLine\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*['"]([^'"]+)['"]\s*,\s*(\d+)\s*\)/gi
  let match
  while ((match = lineRegex.exec(text)) !== null) {
    commands.push({
      type: 'line',
      x1: parseInt(match[1]),
      y1: parseInt(match[2]),
      x2: parseInt(match[3]),
      y2: parseInt(match[4]),
      color: match[5],
      width: parseInt(match[6]),
    })
  }

  // Pattern for drawCircle: drawCircle(x, y, radius, '#color', filled)
  const circleRegex = /drawCircle\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*['"]([^'"]+)['"]\s*,\s*(true|false)\s*\)/gi
  while ((match = circleRegex.exec(text)) !== null) {
    commands.push({
      type: 'circle',
      x: parseInt(match[1]),
      y: parseInt(match[2]),
      radius: parseInt(match[3]),
      color: match[4],
      filled: match[5] === 'true',
    })
  }

  // Pattern for drawRectangle: drawRectangle(x, y, width, height, '#color', filled)
  const rectRegex = /drawRectangle\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*['"]([^'"]+)['"]\s*,\s*(true|false)\s*\)/gi
  while ((match = rectRegex.exec(text)) !== null) {
    commands.push({
      type: 'rectangle',
      x: parseInt(match[1]),
      y: parseInt(match[2]),
      width: parseInt(match[3]),
      height: parseInt(match[4]),
      color: match[5],
      filled: match[6] === 'true',
    })
  }

  // Pattern for drawText: drawText(x, y, 'text', '#color', fontSize)
  const textRegex = /drawText\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*['"]([^'"]+)['"]\s*,\s*['"]([^'"]+)['"]\s*,\s*(\d+)\s*\)/gi
  while ((match = textRegex.exec(text)) !== null) {
    commands.push({
      type: 'text',
      x: parseInt(match[1]),
      y: parseInt(match[2]),
      text: match[3],
      color: match[4],
      fontSize: parseInt(match[5]),
    })
  }

  // Pattern for clear: clear()
  const clearRegex = /clear\s*\(\s*\)/gi
  while ((match = clearRegex.exec(text)) !== null) {
    commands.push({
      type: 'clear',
    })
  }

  return commands
}

export const executeCommand = async (command, drawingEngine) => {
  try {
    switch (command.type) {
      case 'line':
        drawingEngine.drawLine(
          command.x1,
          command.y1,
          command.x2,
          command.y2,
          command.color,
          command.width
        )
        break

      case 'circle':
        drawingEngine.drawCircle(
          command.x,
          command.y,
          command.radius,
          command.color,
          command.filled
        )
        break

      case 'rectangle':
        drawingEngine.drawRectangle(
          command.x,
          command.y,
          command.width,
          command.height,
          command.color,
          command.filled
        )
        break

      case 'text':
        drawingEngine.drawText(
          command.x,
          command.y,
          command.text,
          command.color,
          command.fontSize
        )
        break

      case 'clear':
        drawingEngine.clear()
        break

      default:
        console.warn(`Unknown command type: ${command.type}`)
    }

    return { success: true, command }
  } catch (error) {
    console.error(`Error executing command:`, error)
    return { success: false, command, error: error.message }
  }
}

export default {
  parseDrawingCommands,
  executeCommand,
}
