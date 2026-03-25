import { useState } from 'react'

const PRESET_COLORS = [
  '#F4C98A', '#F48A8A', '#8AB8F4', '#8AF4B4',
  '#D98AF4', '#F4E28A', '#8AF4F4', '#F4A88A',
]

export default function TaskInput({ onAdd }) {
  const [text, setText] = useState('')
  const [color, setColor] = useState(PRESET_COLORS[0])

  const handleSubmit = () => {
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed, color)
    setText('')
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="task-input-wrap">
      <div className="task-input-row">
        <input
          className="task-input"
          type="text"
          placeholder="Nova tarefa..."
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKey}
        />
        <button className="task-add-btn" onClick={handleSubmit}>
          <span>+</span>
        </button>
      </div>
      <div className="color-picker">
        <span className="color-label">Cor da tarefa:</span>
        <div className="color-swatches">
          {PRESET_COLORS.map(c => (
            <button
              key={c}
              className={`swatch ${color === c ? 'swatch--active' : ''}`}
              style={{ background: c }}
              onClick={() => setColor(c)}
              title={c}
            />
          ))}
          <label className="swatch swatch--custom" title="Cor personalizada">
            <span>+</span>
            <input
              type="color"
              value={color}
              onChange={e => setColor(e.target.value)}
            />
          </label>
        </div>
      </div>
    </div>
  )
}