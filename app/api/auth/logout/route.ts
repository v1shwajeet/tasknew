export async function POST() {
  const response = Response.json({ message: "Logged out successfully" }, { status: 200 })
  response.cookies.set("token", "", {
    httpOnly: true,
    maxAge: 0,
    path: "/",
  })
  return response
}
