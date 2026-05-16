import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <AppRoutes />
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App