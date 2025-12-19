import { useEffect, useMemo, useState } from 'react'
import {
  Box,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  TextField,
  Snackbar,
  Alert,
} from '@mui/material'
import type { Project } from '../types'
import { createProject, fetchProjects } from '../api'
import { ProjectList } from '../components/ProjectList'

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [sortAsc, setSortAsc] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [form, setForm] = useState({ name: '', description: '' })

  useEffect(() => {
    const run = async () => {
      setLoading(true)
      try {
        const res = await fetchProjects({ limit: 50 })
        setProjects(res.items)
      } catch (err) {
        setError('Failed to load projects')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  const filtered = useMemo(() => {
    const byText = projects.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    return byText.sort((a, b) => (sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)))
  }, [projects, search, sortAsc])

  const saveProject = async () => {
    if (!form.name.trim()) return
    try {
      const created = await createProject({ name: form.name, description: form.description })
      setProjects((p) => [created, ...p])
      setDialogOpen(false)
      setForm({ name: '', description: '' })
    } catch (err) {
      setError('Unable to create project')
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" flexDirection="column" gap={2}>
        {loading ? <CircularProgress /> : <ProjectList projects={filtered} search={search} onSearchChange={setSearch} onSortToggle={() => setSortAsc((p) => !p)} onCreate={() => setDialogOpen(true)} />}
      </Box>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth>
        <DialogTitle>Create project</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
          <TextField label="Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
          <TextField label="Description" multiline minRows={3} value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button onClick={saveProject} variant="contained" disabled={!form.name}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={!!error} autoHideDuration={4000} onClose={() => setError(null)}>
        <Alert severity="error">{error}</Alert>
      </Snackbar>
    </Container>
  )
}
