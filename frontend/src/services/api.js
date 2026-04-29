const BASE_URL = "http://localhost:8080";

export const api = {
  register: (data) =>
    fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }),

  login: (data) =>
    fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    }),

  getFolders: () =>
    fetch(`${BASE_URL}/folders`, {
      credentials: "include",
    }),

  createFolder: (name) =>
    fetch(`${BASE_URL}/folders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
      credentials: "include",
    }),

  deleteFolder: (id) =>
    fetch(`${BASE_URL}/folders/${id}`, {
      method: "DELETE",
      credentials: "include",
    }),
};