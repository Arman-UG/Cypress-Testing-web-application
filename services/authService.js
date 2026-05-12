import { fakeDelay } from "@/utils/fakeDelay";

export async function loginUser(email, password) {
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Login failed");
    }

    return {
      success: true,
      token: data.token,
      user: data.user,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export async function logoutUser() {
  try {
    localStorage.removeItem("token");
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}

export function getStoredToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

export function setStoredToken(token) {
  if (typeof window === "undefined") return;
  localStorage.setItem("token", token);
}
