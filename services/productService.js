export async function fetchProducts(filters = {}) {
  try {
    const queryParams = new URLSearchParams();

    if (filters.id) queryParams.append("id", filters.id);
    if (filters.category) queryParams.append("category", filters.category);

    const response = await fetch(`/api/products?${queryParams.toString()}`);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    return {
      success: true,
      products: data.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      products: [],
    };
  }
}

export async function getProductById(id) {
  try {
    const response = await fetch(`/api/products?id=${id}`);

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    const data = await response.json();
    return {
      success: true,
      product: data.data[0] || null,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
      product: null,
    };
  }
}
