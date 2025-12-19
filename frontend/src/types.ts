export type ProjectStatus = 'Active' | 'Archived'
export type TaskPriority = 'Low' | 'Medium' | 'High'
export type TaskState = 'Todo' | 'InProgress' | 'Done'

export interface Project {
  id: string
  name: string
  description?: string
  status: ProjectStatus
  created_at: string
  updated_at: string
}

export interface Task {
  id: string
  project_id: string
  title: string
  description?: string
  priority: TaskPriority
  state: TaskState
  due_date?: string | null
  created_at: string
  updated_at: string
}

export interface Paginated<T> {
  total: number
  items: T[]
}

export interface ApiError {
  title: string
  detail: string
  errors?: unknown
}

