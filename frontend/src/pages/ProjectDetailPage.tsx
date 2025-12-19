import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link as RouterLink } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'
import Grid from '@mui/material/Grid'
import AddIcon from '@mui/icons-material/Add'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
import { fetchProject, fetchTasks, createTask, updateTask, deleteTask } from '../api'
import type { Project, Task } from '../types'
import { TaskTable } from '../components/TaskTable'
import { TaskFormDialog } from '../components/TaskFormDialog'

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined)

  useEffect(() => {
    const run = async () => {
      if (!id) return
      try {
        const [proj, taskRes] = await Promise.all([
          fetchProject(id),
          fetchTasks({ project_id: id, limit: 100 }),
        ])
        setProject(proj)
        setTasks(taskRes.items)
      } catch (err) {
        setError('Failed to load project')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [id])

  const handleCreate = async (payload: Partial<Task>) => {
    if (!project) return
    const created = await createTask({ ...payload, project_id: project.id })
    setTasks((t) => [created, ...t])
    setDialogOpen(false)
  }

  const handleUpdate = async (payload: Partial<Task>) => {
    if (!payload.id) return
    const updated = await updateTask(payload.id, payload)
    setTasks((t) => t.map((item) => (item.id === updated.id ? updated : item)))
    setDialogOpen(false)
    setEditingTask(undefined)
  }

  const handleDelete = async (task: Task) => {
    await deleteTask(task.id)
    setTasks((t) => t.filter((i) => i.id !== task.id))
  }

  if (loading) return <CircularProgress />
  if (!project) return <Alert severity="error">Project not found</Alert>

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)}>
            Back
          </Button>
          <Typography variant="h4">{project.name}</Typography>
          <Chip label={project.status} color={project.status === 'Active' ? 'success' : 'default'} />
        </Stack>
        <Button component={RouterLink} to={`/task-editor?projectId=${project.id}`} variant="outlined">
          Open Task Editor
        </Button>
      </Box>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Box p={2} borderRadius={2} bgcolor="background.paper" boxShadow={2}>
            <Typography variant="subtitle1" gutterBottom>
              Overview
            </Typography>
            <Typography color="text.secondary">{project.description || 'No description provided'}</Typography>
            <Typography variant="caption" color="text.secondary">
              Updated {new Date(project.updated_at).toLocaleString()}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={8}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
            <Typography variant="h6">Tasks</Typography>
            <Button startIcon={<AddIcon />} variant="contained" onClick={() => setDialogOpen(true)}>
              Add Task
            </Button>
          </Box>
          <TaskTable
            tasks={tasks}
            onEdit={(task) => {
              setEditingTask(task)
              setDialogOpen(true)
            }}
            onDelete={handleDelete}
          />
        </Grid>
      </Grid>

      <TaskFormDialog
        open={dialogOpen}
        initial={editingTask || { project_id: project.id }}
        onClose={() => {
          setDialogOpen(false)
          setEditingTask(undefined)
        }}
        onSubmit={editingTask ? handleUpdate : handleCreate}
      />

      <Snackbar open={!!error} autoHideDuration={4000} onClose={() => setError(null)}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Container>
  )
}
