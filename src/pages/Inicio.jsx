import SkillCard from '../components/SkillCard';
import './Inicio.css';

import imgCsharp from '../assets/skill-csharp.png';
import imgVr from '../assets/skill-vr.png';
import imgUnity from '../assets/skill-unity.png';
import imgMicro from '../assets/skill-microcontroladores.png';
import imgPython from '../assets/skill-python.png';
import imgDb from '../assets/skill-bases-datos.png';

const habilidades = [
  {
    titulo: 'Programación en C#',
    descripcion:
      'Manejo de programación en el lenguaje C#, para construcción y diseño de programas e interfaces gráficas.',
    imagen: imgCsharp,
  },
  {
    titulo: 'Programación en VR/3D',
    descripcion:
      'Manejo de la interfaz de programación para entornos de realidad virtual, Oculus, mediante Unity.',
    imagen: imgVr,
  },
  {
    titulo: 'Programación en Unity',
    descripcion:
      'Desarrollo de juegos ligeros y estructuras 3D vía Unity, mediante programación en C#, para plataformas de PC y VR.',
    imagen: imgUnity,
  },
  {
    titulo: 'Microcontroladores',
    descripcion:
      'Programación en C para microcontroladores y circuitos físicos.',
    imagen: imgMicro,
  },
  {
    titulo: 'Desarrollo en Python',
    descripcion:
      'Desarrollo de sistemas e interfaces vía Python, sistemas de facturación con manejo de bases de datos.',
    imagen: imgPython,
  },
  {
    titulo: 'Bases de datos',
    descripcion:
      'Construcción, manejo y análisis de bases de datos en diferentes estructuras e interfaces: MySQL y Power BI.',
    imagen: imgDb,
  },
];

export default function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Wilfredo Domínguez</h1>
          <p>Ingeniero en sistemas — desarrollo de software, juegos y datos</p>
        </div>
      </section>

      <section id="habilidades" className="skills">
        <div className="skills-heading">
          <h2>Habilidades</h2>
          <p>Tecnologías y herramientas con las que trabajo</p>
        </div>
        <div className="skills-grid">
          {habilidades.map((hab) => (
            <SkillCard
              key={hab.titulo}
              titulo={hab.titulo}
              descripcion={hab.descripcion}
              imagen={hab.imagen}
            />
          ))}
        </div>
      </section>
    </>
  );
}
