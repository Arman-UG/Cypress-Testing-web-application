import { fakeDelay } from "@/utils/fakeDelay";
import fs from "fs";
import path from "path";

export async function POST(request) {
  try {
    await fakeDelay(1000);

    const { email, password } = await request.json();

    if (!email || !password) {
      return Response.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    // Read users data from JSON file
    const usersPath = path.join(process.cwd(), "data", "users.json");
    const usersData = JSON.parse(fs.readFileSync(usersPath, "utf8"));

    // Find user by email
    const user = usersData.find((u) => u.email === email);

    if (!user) {
      return Response.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (user.password !== password) {
      return Response.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (user.status === "locked") {
      return Response.json({ error: "Account is locked" }, { status: 403 });
    }

    // Generate fake JWT token
    const token = btoa(JSON.stringify({ userId: user.id, email: user.email }));

    return Response.json(
      {
        success: true,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
