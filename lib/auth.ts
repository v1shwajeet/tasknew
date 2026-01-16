import bcrypt from "bcryptjs"
import { sql } from "./db"

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export async function getUserByEmail(email: string) {
  try {
    const result = await sql`
      SELECT id, email, password FROM users WHERE email = ${email}
    `
    return result[0] || null
  } catch (error) {
    console.error("Error fetching user:", error)
    return null
  }
}

export async function createUser(email: string, password: string) {
  try {
    const hashedPassword = await hashPassword(password)
    const result = await sql`
      INSERT INTO users (email, password, created_at)
      VALUES (${email}, ${hashedPassword}, NOW())
      RETURNING id, email
    `
    return result[0]
  } catch (error) {
    console.error("Error creating user:", error)
    throw new Error("Failed to create user")
  }
}
