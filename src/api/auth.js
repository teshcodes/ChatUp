 const API_URL = "http://192.168.0.104:5000/api/auth";

export async function registerUser(userData) {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    const data = await response.json();
    console.log("Register response:", data);
    return data;
  } catch (error) {
    console.error("Error registering user:", error);
  }
}
