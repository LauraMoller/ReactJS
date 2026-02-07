import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Cadastro from './pages/Cadastro';
import Detalhes from './pages/Detalhes';

function App() {
  return (
    <BrowserRouter>
      <h1>Cadastre cursos e se inscreva neles!</h1>

      <nav>
        <Link to="/">Home</Link> |
        <Link to="/cadastro">Cadastro</Link> 
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cadastro" element={<Cadastro />} />
        <Route path="/detalhes/:id" element={<Detalhes />} />     
        </Routes>
    </BrowserRouter>
  );
}

export default App;