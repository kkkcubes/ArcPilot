import api from "../api/axios";

export async function login(email, password) {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  const auth = response.data;

  localStorage.setItem("jwt", auth.token);
  localStorage.setItem("userId", auth.id);
  localStorage.setItem("userName", auth.name);
  localStorage.setItem("userEmail", auth.email);

  return auth;
}

export async function register(name, email, password) {
  const response = await api.post("/auth/register", {
    name,
    email,
    password,
  });

  return response.data;
}

export function logout() {
  localStorage.removeItem("jwt");
  localStorage.removeItem("userId");
  localStorage.removeItem("userName");
  localStorage.removeItem("userEmail");

  localStorage.removeItem("walletAddress");
  localStorage.removeItem("walletConnected");
}

export function isAuthenticated() {
  return !!localStorage.getItem("jwt");
}