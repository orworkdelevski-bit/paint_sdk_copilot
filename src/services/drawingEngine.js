import { fabric } from 'fabric'

class DrawingEngine {
  constructor(canvasElement) {
    this.canvas = new fabric.Canvas(canvasElement, {
      width: canvasElement.clientWidth,
      height: canvasElement.clientHeight,
      backgroundColor: '#ffffff',
      isDrawingMode: false,
    })
  }

  setDrawingMode(enabled) {
    this.canvas.isDrawingMode = enabled
  }

  setBrushColor(color) {
    this.canvas.freeDrawingBrush.color = color
  }

  setBrushSize(size) {
    this.canvas.freeDrawingBrush.width = size
  }

  drawLine(x1, y1, x2, y2, color = '#000000', width = 2) {
    const line = new fabric.Line([x1, y1, x2, y2], {
      stroke: color,
      strokeWidth: width,
      selectable: false,
    })
    this.canvas.add(line)
    this.canvas.renderAll()
    return line
  }

  drawCircle(x, y, radius, color = '#000000', filled = false) {
    const circle = new fabric.Circle({
      left: x - radius,
      top: y - radius,
      radius: radius,
      fill: filled ? color : 'transparent',
      stroke: color,
      strokeWidth: 2,
      selectable: false,
    })
    this.canvas.add(circle)
    this.canvas.renderAll()
    return circle
  }

  drawRectangle(x, y, width, height, color = '#000000', filled = false) {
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
    this.canvas.add(rect)
    this.canvas.renderAll()
    return rect
  }

  drawText(x, y, text, color = '#000000', fontSize = 16) {
    const fabricText = new fabric.Text(text, {
      left: x,
      top: y,
      fill: color,
      fontSize: fontSize,
      fontFamily: 'Arial',
      selectable: false,
    })
    this.canvas.add(fabricText)
    this.canvas.renderAll()
    return fabricText
  }

  clear() {
    this.canvas.clear()
    this.canvas.renderAll()
  }

  toJSON() {
    return this.canvas.toJSON()
  }

  loadFromJSON(json, callback) {
    this.canvas.loadFromJSON(json, () => {
      this.canvas.renderAll()
      if (callback) callback()
    })
  }

  toImage() {
    return this.canvas.toDataURL('image/png')
  }

  resize(width, height) {
    this.canvas.setWidth(width)
    this.canvas.setHeight(height)
    this.canvas.renderAll()
  }

  getCanvas() {
    return this.canvas
  }
}

export default DrawingEngine
