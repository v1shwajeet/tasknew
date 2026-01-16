import { neon } from "@neondatabase/serverless"
import { cookies } from "next/headers"

const sql = neon(process.env.DATABASE_URL!)

async function getUserId(): Promise<number | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get("token")
  return token ? Number.parseInt(token.value) : null
}

export async function GET() {
  try {
    const userId = await getUserId()

    if (!userId) {
      return Response.json({ message: "Unauthorized" }, { status: 401 })
    }

    const tasks = await sql`SELECT * FROM tasks WHERE user_id = ${userId} ORDER BY created_at DESC`

    return Response.json({ tasks }, { status: 200 })
  } catch (error) {
    console.error("Error fetching tasks:", error)
    return Response.json({ message: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserId()

    if (!userId) {
      return Response.json({ message: "Unauthorized" }, { status: 401 })
    }

    const { title, description, status, priority } = await request.json()

    if (!title) {
      return Response.json({ message: "Title is required" }, { status: 400 })
    }

    const result =
      await sql`INSERT INTO tasks (user_id, title, description, status, priority) VALUES (${userId}, ${title}, ${description || ""}, ${status || "pending"}, ${priority || "medium"}) RETURNING *`

    return Response.json({ task: result[0] }, { status: 201 })
  } catch (error) {
    console.error("Error creating task:", error)
    return Response.json({ message: "Internal server error" }, { status: 500 })
  }
}
