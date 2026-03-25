import TaskItem from './taskitem'

export default function TaskList({ tasks, onDelete, onEdit, onToggle }) {
  return (
    <ul className="task-list">
      {tasks.map((task, i) => (
        <TaskItem
          key={task.id}
          task={task}
          index={i}
          onDelete={onDelete}
          onEdit={onEdit}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}