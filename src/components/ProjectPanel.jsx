import './ProjectPanel.css';


export default function ProjectPanel({
  imagen,
  titulo,
  subtitulo,
  descripcion,
  aporte,
  stack = [],
  link,
  placeholderTexto,
  reverse = false,
}) {
  return (
    <div className={`project-panel ${reverse ? 'project-panel-reverse' : ''}`}>
      <div className="project-panel-image">
        {imagen ? (
          <img src={imagen} alt={titulo} />
        ) : (
          <div className="project-panel-placeholder">
            {placeholderTexto || (
              <>
                Captura del proyecto
                <br />
                (reemplazar imagen)
              </>
            )}
          </div>
        )}
      </div>
      <div className="project-panel-text">
        <h2>{titulo}</h2>
        <p className="project-panel-subtitle">{subtitulo}</p>
        <p>{descripcion}</p>

        {stack.length > 0 && (
          <ul className="project-panel-stack">
            {stack.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}

        <p className="project-panel-aporte">{aporte}</p>

        {link && (
          <a
            className="project-panel-link"
            href={link}
            target="_blank"
            rel="noreferrer"
          >
            Ver repositorio →
          </a>
        )}
      </div>
    </div>
  );
}
