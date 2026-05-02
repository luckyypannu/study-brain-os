import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Navbar  from './components/Navbar'
import Dashboard from './pages/Dashboard'
import Tasks     from './pages/Tasks'
import Notes     from './pages/Notes'
import Focus     from './pages/Focus'

// PageWrapper adds a fade-in animation every time the route changes
function PageWrapper({ children }) {
  const location = useLocation()
  return (
    <div key={location.pathname} className="page-enter flex-1 overflow-y-auto">
      {children}
    </div>
  )
}

function Layout() {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0D0D0D]">
      {/* Fixed left sidebar */}
      <Sidebar />

      {/* Right side: navbar + page content */}
      <div className="flex flex-col flex-1 min-w-0">
        <Navbar />

        <PageWrapper>
          <Routes>
            <Route path="/"       element={<Dashboard />} />
            <Route path="/tasks"  element={<Tasks />} />
            <Route path="/notes"  element={<Notes />} />
            <Route path="/focus"  element={<Focus />} />
          </Routes>
        </PageWrapper>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  )
}
