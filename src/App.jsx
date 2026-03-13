import './App.css'
import Home from './pages/Home';
import Pokedex from './pages/Pokedex.jsx';
import Journal from './pages/Journal.jsx';
import NotFound from './pages/NotFound.jsx';
import { Routes, Route, NavLink } from 'react-router';

function App() {

    return (
    <div className="app-container">
      <nav className = "FixesButtonOutput">
        <NavLink id="Home" to="/" end>Home</NavLink>
        <NavLink id="Browsing" to="/pokedex">Browse Pokemon</NavLink>
        <NavLink id="Journal"to="/journal">Journal</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<Pokedex />} />
        <Route path="/journal" element={<Journal />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App