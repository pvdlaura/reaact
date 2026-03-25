import { useState } from 'react'

const PRESET_COLORS = [
  '#F4C98A', '#F48A8A', '#8AB8F4', '#8AF4B4',
  '#D98AF4', '#F4E28A', '#8AF4F4', '#F4A88A',
]

function TaskItem({ task, index, onDelete, onEdit, onToggle }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const [editColor, setEditColor] = useState(task.color)

  const saveEdit = () => {
    const trimmed = editText.trim()
    if (!trimmed) return
    onEdit(task.id, trimmed, editColor)
    setEditing(false)
  }

  const cancelEdit = () => {
    setEditText(task.text)
    setEditColor(task.color)
    setEditing(false)
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') saveEdit()
    if (e.key === 'Escape') cancelEdit()
  }

  return (
    <li
      className={`task-item ${task.completed ? 'task-item--done' : ''}`}
      style={{ '--task-color': task.color, animationDelay: `${index * 40}ms` }}
    >
      <div className="task-color-stripe" />

      {editing ? (
        <div className="task-edit-mode">
          <input
            className="task-edit-input"
            value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={handleKey}
            autoFocus
          />
          <div className="task-edit-colors">
            {PRESET_COLORS.map(c => (
              <button
                key={c}
                className={`swatch swatch--sm ${editColor === c ? 'swatch--active' : ''}`}
                style={{ background: c }}
                onClick={() => setEditColor(c)}
              />
            ))}
            <label className="swatch swatch--sm swatch--custom" title="Personalizar">
              <span>+</span>
              <input type="color" value={editColor} onChange={e => setEditColor(e.target.value)} />
            </label>
          </div>
          <div className="task-edit-actions">
            <button className="btn-save" onClick={saveEdit}>Salvar</button>
            <button className="btn-cancel" onClick={cancelEdit}>Cancelar</button>
          </div>
        </div>
      ) : (
        <div className="task-view-mode">
          <button
            className={`task-check ${task.completed ? 'task-check--done' : ''}`}
            onClick={() => onToggle(task.id)}
            title="Marcar como concluída"
          >
            {task.completed ? '✓' : ''}
          </button>
          <span className="task-text">{task.text}</span>
          <div className="task-actions">
            <button className="task-btn task-btn--edit" onClick={() => setEditing(true)} title="Editar">
              ✎
            </button>
            <button className="task-btn task-btn--delete" onClick={() => onDelete(task.id)} title="Excluir">
              ✕
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

export default TaskItem