import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Proyectos from './pages/Proyectos';
import SobreMi from './pages/SobreMi';
import Contacto from './pages/Contacto';
import './App.css';

// Portafolio de Wilfredo Domínguez Portales Web 1

export default function App() {
  return (
    <BrowserRouter>
      <div className="contenedor">
        <Navbar />
        <main className="contenido">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/proyectos" element={<Proyectos />} />
            <Route path="/sobre-mi" element={<SobreMi />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
