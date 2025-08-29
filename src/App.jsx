import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import AddCreator from './pages/AddCreator'
import EditCreator from './pages/EditCreator'

function App() {
  return (
    <BrowserRouter>
      <header className="app-header">
        <h1>Creatorverse</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/creators/new">Add Creator</Link>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ShowCreators />} />
          <Route path="/creators/new" element={<AddCreator />} />
          <Route path="/creators/:id" element={<ViewCreator />} />
          <Route path="/creators/:id/edit" element={<EditCreator />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
