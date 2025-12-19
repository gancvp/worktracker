import { useMemo } from 'react'
import {
  Card,
  CardContent,
  Typography,
  TextField,
  IconButton,
  Stack,
  Button,
  Chip,
  Divider,
  Tooltip,
} from '@mui/material'
import SortIcon from '@mui/icons-material/Sort'
import AddIcon from '@mui/icons-material/Add'
import { Link } from 'react-router-dom'
import type { Project } from '../types'

interface Props {
  projects: Project[]
  search: string
  onSearchChange: (value: string) => void
  onSortToggle: () => void
  onCreate: () => void
}

export function ProjectList({ projects, search, onSearchChange, onSortToggle, onCreate }: Props) {
  const sorted = useMemo(() => projects, [projects])

  return (
    <Card sx={{ backdropFilter: 'blur(8px)' }}>
      <CardContent>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center" justifyContent="space-between">
          <Typography variant="h5">Projects</Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <TextField
              label="Search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              size="small"
            />
            <Tooltip title="Toggle sort">
              <IconButton onClick={onSortToggle} aria-label="sort">
                <SortIcon />
              </IconButton>
            </Tooltip>
            <Button startIcon={<AddIcon />} variant="contained" onClick={onCreate}>
              New Project
            </Button>
          </Stack>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack spacing={1}>
          {sorted.map((project) => (
            <Card key={project.id} variant="outlined" sx={{ borderColor: 'primary.main' }}>
              <CardContent>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} justifyContent="space-between" alignItems="center">
                  <Stack spacing={0.5}>
                    <Typography variant="h6">{project.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {project.description || 'No description yet'}
                    </Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Chip label={project.status} color={project.status === 'Active' ? 'success' : 'default'} />
                    <Button component={Link} to={`/projects/${project.id}`} variant="text">
                      Open
                    </Button>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
          {sorted.length === 0 && <Typography color="text.secondary">No projects found.</Typography>}
        </Stack>
      </CardContent>
    </Card>
  )
}
