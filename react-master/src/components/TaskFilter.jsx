const FILTERS = [
  { value: 'all', label: 'Todas' },
  { value: 'active', label: 'Ativas' },
  { value: 'completed', label: 'Concluídas' },
]

export default function TaskFilter({ filter, onChange, tasks }) {
  const counts = {
    all: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  }

  return (
    <div className="filter-bar">
      {FILTERS.map(f => (
        <button
          key={f.value}
          className={`filter-btn ${filter === f.value ? 'filter-btn--active' : ''}`}
          onClick={() => onChange(f.value)}
        >
          {f.label}
          <span className="filter-count">{counts[f.value]}</span>
        </button>
      ))}
    </div>
  )
}