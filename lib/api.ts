const API_BASE_URL = "https://pasoje9635.pythonanywhere.com/api";

export interface About {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string | null;
  cv_link: string | null;
}

export interface Skill {
  id: number;
  name: string;
  icon: string | null;
  percentage: number | null;
  order: number | null;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string | null;
  technologies: string;
  demo_link: string;
  repo_link: string;
  order: number | null;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  start_date: string;
  end_date: string;
  description: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export interface ContactMessageResponse {
  id: number;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}

export const fetcher = (url: string) => fetch(url).then((res) => res.json());

// Auth helpers
export const getAuthToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("admin_token");
  }
  return null;
};

export const setAuthToken = (token: string) => {
  localStorage.setItem("admin_token", token);
};

export const removeAuthToken = () => {
  localStorage.removeItem("admin_token");
};

export const isAuthenticated = () => {
  return !!getAuthToken();
};

// Helper for authenticated requests
const authFetch = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Token ${token}`;
  }
  const response = await fetch(url, { ...options, headers });
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
};

export const api = {
  // Public
  getAbout: () => fetch(`${API_BASE_URL}/about/`).then((res) => res.json()),
  getSkills: () => fetch(`${API_BASE_URL}/skills/`).then((res) => res.json()),
  getProjects: () =>
    fetch(`${API_BASE_URL}/projects/`).then((res) => res.json()),
  getExperiences: () =>
    fetch(`${API_BASE_URL}/experiences/`).then((res) => res.json()),

  sendContact: async (data: ContactMessage) => {
    const response = await fetch(`${API_BASE_URL}/contact/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error("Failed to send message");
    return response.json();
  },

  // Admin - Login
  login: async (username: string, password: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!response.ok) throw new Error("Login failed");
    return response.json();
  },

  // Admin - About CRUD
  adminGetAbout: () => authFetch(`${API_BASE_URL}/about/`),
  adminCreateAbout: (data: Partial<About>) =>
    authFetch(`${API_BASE_URL}/about/`, { method: "POST", body: JSON.stringify(data) }),
  adminUpdateAbout: (id: number, data: Partial<About>) =>
    authFetch(`${API_BASE_URL}/about/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  adminDeleteAbout: (id: number) =>
    authFetch(`${API_BASE_URL}/about/${id}/`, { method: "DELETE" }),

  // Admin - Skills CRUD
  adminGetSkills: () => authFetch(`${API_BASE_URL}/skills/`),
  adminCreateSkill: (data: Partial<Skill>) =>
    authFetch(`${API_BASE_URL}/skills/`, { method: "POST", body: JSON.stringify(data) }),
  adminUpdateSkill: (id: number, data: Partial<Skill>) =>
    authFetch(`${API_BASE_URL}/skills/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  adminDeleteSkill: (id: number) =>
    authFetch(`${API_BASE_URL}/skills/${id}/`, { method: "DELETE" }),

  // Admin - Projects CRUD
  adminGetProjects: () => authFetch(`${API_BASE_URL}/projects/`),
  adminCreateProject: (data: Partial<Project>) =>
    authFetch(`${API_BASE_URL}/projects/`, { method: "POST", body: JSON.stringify(data) }),
  adminUpdateProject: (id: number, data: Partial<Project>) =>
    authFetch(`${API_BASE_URL}/projects/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  adminDeleteProject: (id: number) =>
    authFetch(`${API_BASE_URL}/projects/${id}/`, { method: "DELETE" }),

  // Admin - Experiences CRUD
  adminGetExperiences: () => authFetch(`${API_BASE_URL}/experiences/`),
  adminCreateExperience: (data: Partial<Experience>) =>
    authFetch(`${API_BASE_URL}/experiences/`, { method: "POST", body: JSON.stringify(data) }),
  adminUpdateExperience: (id: number, data: Partial<Experience>) =>
    authFetch(`${API_BASE_URL}/experiences/${id}/`, { method: "PUT", body: JSON.stringify(data) }),
  adminDeleteExperience: (id: number) =>
    authFetch(`${API_BASE_URL}/experiences/${id}/`, { method: "DELETE" }),

  // Admin - Contact Messages
  adminGetMessages: () => authFetch(`${API_BASE_URL}/contact/`),
  adminDeleteMessage: (id: number) =>
    authFetch(`${API_BASE_URL}/contact/${id}/`, { method: "DELETE" }),
};

export const API_URLS = {
  about: `${API_BASE_URL}/about/`,
  skills: `${API_BASE_URL}/skills/`,
  projects: `${API_BASE_URL}/projects/`,
  experiences: `${API_BASE_URL}/experiences/`,
  contact: `${API_BASE_URL}/contact/`,
};
