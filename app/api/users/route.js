import { fakeDelay } from "@/utils/fakeDelay";
import fs from "fs";
import path from "path";

export async function GET(request) {
  try {
    await fakeDelay(800);

    // Read users data from JSON file
    const usersPath = path.join(process.cwd(), "data", "users.json");
    const usersData = JSON.parse(fs.readFileSync(usersPath, "utf8"));

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    let filteredUsers = [...usersData];

    // Remove passwords from response for security
    filteredUsers = filteredUsers.map(({ password, ...rest }) => rest);

    // Filter by ID
    if (id) {
      filteredUsers = filteredUsers.filter((u) => u.id === parseInt(id));
    }

    return Response.json(
      {
        success: true,
        data: filteredUsers,
        total: filteredUsers.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Users error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
