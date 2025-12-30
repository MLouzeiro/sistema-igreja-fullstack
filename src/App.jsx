import { BrowserRouter as Router, Routes, Route, Link, NavLink } from 'react-router-dom'
import Tarefas from './pages/Tarefas'
import Membros from './pages/Membros'
import Eventos from './pages/Eventos'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <nav className="navbar">
          <div className="nav-brand">
            <h2>🏛️ Sistema Igreja</h2>
          </div>
          <ul className="nav-links">
            <li><NavLink to="/" className={({isActive}) => isActive ? 'active' : ''}>📋 Tarefas</NavLink></li>
            <li><NavLink to="/membros" className={({isActive}) => isActive ? 'active' : ''}>👥 Membros</NavLink></li>
            <li><NavLink to="/eventos" className={({isActive}) => isActive ? 'active' : ''}>📅 Eventos</NavLink></li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Tarefas />} />
            <Route path="/membros" element={<Membros />} />
            <Route path="/eventos" element={<Eventos />} />
          </Routes>
        </main>
      </div>
    </Router>
  )
}

export default App
