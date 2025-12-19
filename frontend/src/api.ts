import axios from 'axios'
import type { Paginated, Project, Task, TaskPriority, TaskState } from './types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  timeout: 8000,
})

export async function fetchProjects(params: { skip?: number; limit?: number; search?: string }) {
  const res = await api.get<Paginated<Project>>('/projects', { params })
  return res.data
}

export async function createProject(payload: Partial<Project>) {
  const res = await api.post<Project>('/projects', payload)
  return res.data
}

export async function updateProject(id: string, payload: Partial<Project>) {
  const res = await api.put<Project>(`/projects/${id}`, payload)
  return res.data
}

export async function deleteProject(id: string) {
  await api.delete(`/projects/${id}`)
}

export async function fetchProject(id: string) {
  const res = await api.get<Project>(`/projects/${id}`)
  return res.data
}

export async function fetchTasks(params: {
  project_id?: string
  state?: TaskState
  priority?: TaskPriority
  due_from?: string
  due_to?: string
  skip?: number
  limit?: number
}) {
  const res = await api.get<Paginated<Task>>('/tasks', { params })
  return res.data
}

export async function createTask(payload: Partial<Task>) {
  const res = await api.post<Task>('/tasks', payload)
  return res.data
}

export async function fetchTask(id: string) {
  const res = await api.get<Task>(`/tasks/${id}`)
  return res.data
}

export async function updateTask(id: string, payload: Partial<Task>) {
  const res = await api.put<Task>(`/tasks/${id}`, payload)
  return res.data
}

export async function deleteTask(id: string) {
  await api.delete(`/tasks/${id}`)
}

export async function fetchHealth() {
  const base = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api').replace(/\/api\/?$/, '')
  const [live, ready] = await Promise.all([axios.get(`${base}/health/live`), axios.get(`${base}/health/ready`)])
  return { live: live.data, ready: ready.data }
}

export default api
