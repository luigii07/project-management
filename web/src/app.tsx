import { Routes, Route, BrowserRouter } from 'react-router'
import { AppLayout } from './layout/app-layout'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route
            index
            element={
              <div>
                <h1>Home</h1>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
