function TaskCounter({ tasks }) {
  const total = tasks.length
  const done = tasks.filter(t => t.completed).length
  const pending = total - done
  const pct = total > 0 ? Math.round((done / total) * 100) : 0

  return (
    <div className="counter">
      <div className="counter-stat">
        <span className="counter-num">{total}</span>
        <span className="counter-label">Total</span>
      </div>
      <div className="counter-divider" />
      <div className="counter-stat">
        <span className="counter-num accent-pending">{pending}</span>
        <span className="counter-label">Pendentes</span>
      </div>
      <div className="counter-divider" />
      <div className="counter-stat">
        <span className="counter-num accent-done">{done}</span>
        <span className="counter-label">Concluídas</span>
      </div>
      <div className="counter-progress-wrap">
        <div className="counter-progress-bar">
          <div className="counter-progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span className="counter-pct">{pct}%</span>
      </div>
    </div>
  )
}

export default TaskCounter