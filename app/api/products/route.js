import { fakeDelay } from "@/utils/fakeDelay";
import fs from "fs";
import path from "path";

export async function GET(request) {
  try {
    await fakeDelay(800);

    // Read products data from JSON file
    const productsPath = path.join(process.cwd(), "data", "products.json");
    const productsData = JSON.parse(fs.readFileSync(productsPath, "utf8"));

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const category = searchParams.get("category");

    let filteredProducts = [...productsData];

    // Filter by ID
    if (id) {
      filteredProducts = filteredProducts.filter((p) => p.id === parseInt(id));
    }

    // Filter by category
    if (category) {
      filteredProducts = filteredProducts.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    return Response.json(
      {
        success: true,
        data: filteredProducts,
        total: filteredProducts.length,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Products error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
