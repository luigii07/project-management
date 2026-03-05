import { Routes, Route, BrowserRouter } from 'react-router'
import { AppLayout } from './layout/app-layout'
import { Dashboard } from './pages/dashboard'
import { Projects } from './pages/projects'
import { Team } from './pages/team'
import { TaskDetails } from './pages/task-details'
import { ProjectDetails } from './pages/project-details'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/team" element={<Team />} />
          <Route path="/task-details" element={<TaskDetails />} />
          <Route path="/project-details" element={<ProjectDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
