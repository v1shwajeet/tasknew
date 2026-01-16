"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import TaskForm from "./task-form"
import TaskList from "./task-list"

interface Task {
  id: number
  title: string
  description: string
  status: string
  priority: string
  created_at: string
}

export default function DashboardContent() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [editingTask, setEditingTask] = useState<Task | null>(null)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks")
      if (res.status === 401) {
        router.push("/login")
        return
      }
      const data = await res.json()
      setTasks(data.tasks || [])
    } catch (error) {
      console.error("Error fetching tasks:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.push("/login")
  }

  const handleTaskSubmit = async (taskData: Omit<Task, "id" | "created_at">) => {
    try {
      if (editingTask) {
        const res = await fetch(`/api/tasks/${editingTask.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        })
        if (res.ok) {
          setEditingTask(null)
          fetchTasks()
        }
      } else {
        const res = await fetch("/api/tasks", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(taskData),
        })
        if (res.ok) {
          fetchTasks()
        }
      }
    } catch (error) {
      console.error("Error saving task:", error)
    }
  }

  const handleDeleteTask = async (id: number) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, { method: "DELETE" })
      if (res.ok) {
        fetchTasks()
      }
    } catch (error) {
      console.error("Error deleting task:", error)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Task Dashboard</h1>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <TaskForm task={editingTask} onSubmit={handleTaskSubmit} onCancel={() => setEditingTask(null)} />
          </div>

          <div className="lg:col-span-2">
            {loading ? (
              <div className="text-center py-8 text-muted-foreground">Loading tasks...</div>
            ) : (
              <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={handleDeleteTask} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
