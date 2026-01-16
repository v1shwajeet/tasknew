"use client"

interface Task {
  id: number
  title: string
  description: string
  status: string
  priority: string
  created_at: string
}

interface TaskListProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (id: number) => void
}

const priorityColors = {
  low: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  medium: "bg-yellow-500/10 text-yellow-600 border-yellow-500/30",
  high: "bg-red-500/10 text-red-600 border-red-500/30",
}

const statusColors = {
  pending: "bg-gray-500/10 text-gray-600 border-gray-500/30",
  "in-progress": "bg-blue-500/10 text-blue-600 border-blue-500/30",
  completed: "bg-green-500/10 text-green-600 border-green-500/30",
}

export default function TaskList({ tasks, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="text-lg">No tasks yet. Create one to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task.id}
          className="bg-card border border-border rounded-lg p-4 hover:border-primary transition-colors"
        >
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold text-foreground">{task.title}</h3>
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(task)}
                className="px-3 py-1 bg-blue-500/20 text-blue-600 rounded hover:bg-blue-500/30 transition-colors text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="px-3 py-1 bg-red-500/20 text-red-600 rounded hover:bg-red-500/30 transition-colors text-sm"
              >
                Delete
              </button>
            </div>
          </div>

          <p className="text-muted-foreground mb-3">{task.description}</p>

          <div className="flex gap-2 flex-wrap">
            <span
              className={`px-3 py-1 rounded text-sm border ${statusColors[task.status as keyof typeof statusColors]}`}
            >
              {task.status}
            </span>
            <span
              className={`px-3 py-1 rounded text-sm border ${priorityColors[task.priority as keyof typeof priorityColors]}`}
            >
              {task.priority}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
