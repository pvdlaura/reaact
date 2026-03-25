export default function Header() {
  const now = new Date()
  const day = now.toLocaleDateString('pt-BR', { weekday: 'long' })
  const date = now.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })

  return (
    <header className="header">
      <div className="header-meta">
        <span className="header-day">{day}</span>
        <span className="header-date">{date}</span>
      </div>
      <h1 className="header-title">
        <span className="title-main">TASKLY</span>
        <span className="title-sub">— sua lista de tarefas</span>
      </h1>
      <div className="header-rule" />
    </header>
  )
}