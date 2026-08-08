import './SobreMi.css';
import fotoPerfil from '../assets/foto-perfil.png';

export default function SobreMi() {
  return (
    <section className="sobre-mi">
      <div className="sobre-mi-photo">
        <img src={fotoPerfil} alt="Wilfredo Domínguez" />
      </div>

      <div className="sobre-mi-content">
        <h1>Sobre mí</h1>
        <p>
          Soy Wilfredo Domínguez, estudiante de Ingeniería en Sistemas. Me
          apasiona el escoutismo y el aprendizaje constante de nuevas
          habilidades  esa misma curiosidad es la que aplico al desarrollo
          de software, ya sea programando sistemas, explorando realidad
          virtual o trabajando con datos
        </p>

        <h2>Stack técnico</h2>
        <ul className="sobre-mi-stack">
          <li>C#</li>
          <li>Python</li>
          <li>Unity / VR</li>
          <li>Microcontroladores</li>
          <li>MySQL / Power BI</li>
          <li>React</li>
        </ul>
      </div>
    </section>
  );
}
