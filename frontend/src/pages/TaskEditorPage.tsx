import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  FormControl,
  FormLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import Grid from '@mui/material/Grid'
import { createTask, fetchProjects, updateTask, fetchTask } from '../api'
import type { Project, Task } from '../types'

function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export function TaskEditorPage() {
  const query = useQuery()
  const projectIdQuery = query.get('projectId')
  const taskId = query.get('taskId')
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [selectedProject, setSelectedProject] = useState<string | undefined>(projectIdQuery || undefined)
  const [draft, setDraft] = useState<Partial<Task>>({
    title: '',
    description: '',
    priority: 'Medium',
    state: 'Todo',
    due_date: '',
  })
  const [status, setStatus] = useState<'idle' | 'saving' | 'error' | 'loaded'>('idle')
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const run = async () => {
      try {
        const projRes = await fetchProjects({ limit: 100 })
        setProjects(projRes.items)
        if (!selectedProject && projRes.items.length > 0) {
          setSelectedProject(projRes.items[0].id)
        }
        if (taskId) {
          const found = await fetchTask(taskId)
          setDraft(found)
          setSelectedProject(found.project_id)
        }
        setStatus('loaded')
      } catch (err) {
        setError('Unable to load data')
      }
    }
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectIdQuery, taskId])

  const save = async () => {
    if (!selectedProject || !draft.title) {
      setError('Project and title required')
      return
    }
    setStatus('saving')
    try {
      if (draft.id) {
        await updateTask(draft.id, { ...draft, project_id: selectedProject })
      } else {
        await createTask({ ...draft, project_id: selectedProject })
      }
      navigate(-1)
    } catch (err) {
      setStatus('error')
      setError('Failed to save task')
    }
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Box display="flex" alignItems="center" gap={1}>
          <Typography variant="h4">Task Editor</Typography>
          <Chip label="Freeform" color="secondary" />
        </Box>
        {error && <Alert severity="error">{error}</Alert>}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <TextField
              label="Title"
              fullWidth
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              required
              InputProps={{ sx: { fontSize: 22, fontWeight: 600 } }}
            />
            <TextField
              label="Description"
              fullWidth
              multiline
              minRows={6}
              sx={{ mt: 2 }}
              value={draft.description}
              onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              <FormControl fullWidth>
                <FormLabel>Project</FormLabel>
                <Select
                  value={selectedProject || ''}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  displayEmpty
                >
                  {projects.map((p) => (
                    <MenuItem key={p.id} value={p.id}>
                      {p.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <FormLabel>Priority</FormLabel>
                <Select
                  value={draft.priority}
                  onChange={(e) => setDraft((d) => ({ ...d, priority: e.target.value as Task['priority'] }))}
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <FormLabel>Status</FormLabel>
                <Select
                  value={draft.state}
                  onChange={(e) => setDraft((d) => ({ ...d, state: e.target.value as Task['state'] }))}
                >
                  <MenuItem value="Todo">Todo</MenuItem>
                  <MenuItem value="InProgress">In Progress</MenuItem>
                  <MenuItem value="Done">Done</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="Due date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={draft.due_date?.toString().split('T')[0] || ''}
                onChange={(e) => setDraft((d) => ({ ...d, due_date: e.target.value }))}
              />
              <TextField
                label="Tags / metadata"
                placeholder="Comma-separated tags"
                helperText="Decorative field to mimic real-world forms"
              />
            </Stack>
          </Grid>
        </Grid>
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button variant="text" onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={save} disabled={status === 'saving'}>
            {status === 'saving' ? 'Saving…' : 'Save Task'}
          </Button>
        </Stack>
      </Stack>
    </Container>
  )
}
