import { neon } from "@neondatabase/serverless"
import { cookies } from "next/headers"

const sql = neon(process.env.DATABASE_URL!)

async function getUserId(): Promise<number | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")
  return token ? Number.parseInt(token.value) : null
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserId()

    if (!userId) {
      return Response.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { title, description, status, priority } = await request.json()
    const taskId = Number.parseInt(params.id)

    const tasks = await sql`SELECT id FROM tasks WHERE id = ${taskId} AND user_id = ${userId}`

    if (tasks.length === 0) {
      return Response.json({ message: "Task not found" }, { status: 404 })
    }

    const result =
      await sql`UPDATE tasks SET title = ${title}, description = ${description}, status = ${status}, priority = ${priority}, updated_at = NOW() WHERE id = ${taskId} RETURNING *`

    return Response.json({ task: result[0] }, { status: 200 })
  } catch (error) {
    console.error("Error updating task:", error)
    return Response.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await getUserId()

    if (!userId) {
      return Response.json({ message: "Unauthorized" }, { status: 401 })
    }

    const taskId = Number.parseInt(params.id)

    const tasks = await sql`SELECT id FROM tasks WHERE id = ${taskId} AND user_id = ${userId}`

    if (tasks.length === 0) {
      return Response.json({ message: "Task not found" }, { status: 404 })
    }

    await sql`DELETE FROM tasks WHERE id = ${taskId}`

    return Response.json({ message: "Task deleted" }, { status: 200 })
  } catch (error) {
    console.error("Error deleting task:", error)
    return Response.json({ message: "Internal server error" }, { status: 500 })
  }
}
