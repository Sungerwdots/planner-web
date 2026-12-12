import TaskItem from './TaskItem.jsx'

/** LİSTELE işlemi */
export default function TaskList({ tasks, onUpdate, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-sand/30 p-10 text-center">
        <p className="font-medium text-cream">Burada plan yok</p>
        <p className="mt-1 text-sm text-sand/70">Yukarıdaki formdan yeni bir plan ekleyebilirsin.</p>
      </div>
    )
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  )
}
