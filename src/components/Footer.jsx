import './Footer.css';

const columnaContacto = [
  'Correo: wildom0519@gmail.com',
  'Whatsapp: +504 9461-3578',
  'La Ceiba, Honduras',
  'A disponibilidad de proyectos',
];

const columnaNavegacion = [
  { label: 'Inicio', to: '/' },
  { label: 'Habilidades', to: '/#habilidades' },
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Sobre mí', to: '/sobre-mi' },
  { label: 'Contacto', to: '/contacto' },
];

const columnaSigueme = [
  { label: 'Github', href: 'https://github.com/TheWild05' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wilfredo-dominguez-93aa49427/' },
  { label: 'CV', href: '#' },
  { label: 'Portfolio', href: '/' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <div className="footer-social">
          <a href="https://x.com/" aria-label="X" target="_blank" rel="noreferrer">𝕏</a>
          <a href="https://instagram.com/" aria-label="Instagram" target="_blank" rel="noreferrer">IG</a>
          <a href="https://youtube.com/" aria-label="YouTube" target="_blank" rel="noreferrer">YT</a>
          <a href="https://www.linkedin.com/in/wilfredo-dominguez-93aa49427/" aria-label="LinkedIn" target="_blank" rel="noreferrer">in</a>
        </div>
      </div>

      <div className="footer-columns">
        <div className="footer-column">
          <h3>Contacto</h3>
          <ul>
            {columnaContacto.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Navegación</h3>
          <ul>
            {columnaNavegacion.map((item) => (
              <li key={item.label}>
                <a href={item.to}>{item.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>Sígueme en</h3>
          <ul>
            {columnaSigueme.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
