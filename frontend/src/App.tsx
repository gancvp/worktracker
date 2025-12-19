import { useEffect, useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import {
  AppBar,
  Box,
  CssBaseline,
  IconButton,
  Toolbar,
  Typography,
  Container,
  ThemeProvider,
  Button,
  Stack,
} from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { TaskEditorPage } from './pages/TaskEditorPage'
import { fetchHealth } from './api'
import { theme } from './theme'

function HealthBadge() {
  const [status, setStatus] = useState<'checking' | 'ok' | 'error'>('checking')
  useEffect(() => {
    const run = async () => {
      try {
        await fetchHealth()
        setStatus('ok')
      } catch (err) {
        setStatus('error')
      }
    }
    run()
  }, [])

  return (
    <Box
      sx={{
        px: 1.5,
        py: 0.5,
        borderRadius: 2,
        backgroundColor: status === 'ok' ? 'success.light' : 'warning.light',
        color: status === 'ok' ? 'success.contrastText' : 'warning.contrastText',
        fontWeight: 600,
      }}
    >
      {status === 'checking' ? 'Checking…' : status === 'ok' ? 'API healthy' : 'API offline'}
    </Box>
  )
}

function Navigation() {
  const location = useLocation()
  return (
    <Stack direction="row" spacing={2} alignItems="center">
      <Button component={Link} to="/" color={location.pathname === '/' ? 'secondary' : 'inherit'}>
        Projects
      </Button>
      <Button component={Link} to="/task-editor" color={location.pathname.startsWith('/task-editor') ? 'secondary' : 'inherit'}>
        Task Editor
      </Button>
    </Stack>
  )
}

export default function App() {
  const [key, setKey] = useState(0)
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: '100vh',
          background: 'radial-gradient(circle at 20% 20%, #e0f7fa, transparent 25%), radial-gradient(circle at 80% 10%, #ffe8d5, transparent 20%), #f6f7fb',
        }}
      >
        <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: '1px solid #e5e7eb' }}>
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
              Work Tracker
            </Typography>
            <Navigation />
            <IconButton aria-label="refresh" onClick={() => setKey((k) => k + 1)}>
              <RefreshIcon />
            </IconButton>
            <HealthBadge />
          </Toolbar>
        </AppBar>
        <Container key={key} maxWidth="xl" sx={{ pt: 4, pb: 6 }}>
          <Routes>
            <Route path="/" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/task-editor" element={<TaskEditorPage />} />
          </Routes>
        </Container>
      </Box>
    </ThemeProvider>
  )
}

