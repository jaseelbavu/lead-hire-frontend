import { jwtDecode } from "jwt-decode";
import { api } from "./api";
import { User } from "@/types/user";
import { TokenPayload } from "@/types/tokenPayload";

let authToken: string | null = null;

export async function login(userName: string, password: string) {
  const response = await api<{ data: { token: string } }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ userName, password }),
  });

  const token = response.data.token;
  if (!token) throw new Error("Login failed: no token returned");

  authToken = token;
  localStorage.setItem("authToken", token);

  return response;
}

export async function logout(): Promise<any> {
  const token = authToken || localStorage.getItem("authToken");
  if (!token) throw new Error("User not logged in");

  const response = await api("/auth/logout", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
  });

  console.log(response)

  authToken = null;
  localStorage.removeItem("authToken");

  return response;
}

export async function getUser(): Promise<User | boolean> {
  const token = authToken || localStorage.getItem("authToken");
  if (!token) return false;

  const decodedToken = jwtDecode<TokenPayload>(token);
  let user_id = decodedToken.user_id;

  return api<User>(`/auth/user-details/${user_id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
}
