import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Stack,
} from '@mui/material'
import Grid from '@mui/material/Grid'
import type { Task, TaskPriority, TaskState } from '../types'

interface Props {
  open: boolean
  initial?: Partial<Task>
  onClose: () => void
  onSubmit: (data: Partial<Task>) => Promise<void>
}

export function TaskFormDialog({ open, initial, onClose, onSubmit }: Props) {
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [priority, setPriority] = useState<TaskPriority>(initial?.priority || 'Medium')
  const [state, setState] = useState<TaskState>(initial?.state || 'Todo')
  const [dueDate, setDueDate] = useState(initial?.due_date?.split('T')[0] || '')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (open) {
      setTitle(initial?.title || '')
      setDescription(initial?.description || '')
      setPriority(initial?.priority || 'Medium')
      setState(initial?.state || 'Todo')
      setDueDate(initial?.due_date?.split('T')[0] || '')
    }
  }, [initial, open])

  const submit = async () => {
    setSaving(true)
    try {
      await onSubmit({
        ...initial,
        title,
        description,
        priority,
        state,
        due_date: dueDate || undefined,
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initial?.id ? 'Edit Task' : 'New Task'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ mt: 1 }}>
          <TextField required label="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <TextField
            label="Description"
            value={description}
            multiline
            minRows={3}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <TextField select label="Priority" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
                {['Low', 'Medium', 'High'].map((p) => (
                  <MenuItem key={p} value={p}>
                    {p}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={6}>
              <TextField select label="State" value={state} onChange={(e) => setState(e.target.value as TaskState)}>
                {['Todo', 'InProgress', 'Done'].map((s) => (
                  <MenuItem key={s} value={s}>
                    {s}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          <TextField
            label="Due date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={submit} disabled={saving || !title}>
          {saving ? 'Saving...' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
