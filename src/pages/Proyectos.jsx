import ProjectPanel from '../components/ProjectPanel';
import './Proyectos.css';

import imgFacturacion from '../assets/proyecto-facturacion.png';
import imgServidores from '../assets/proyecto-servidores.png';
import imgGestionAulas from '../assets/proyecto-gestionaulas.png';
import imgRentaCarros from '../assets/proyecto-rentacarros.png';

const proyectos = [
  {
    titulo: 'GestionAulas — Backend',
    subtitulo: 'Portales Web 1 · UNICAH, Campus San Isidro',
    descripcion:
      'Sistema web para digitalizar y automatizar la asignación de aulas, docentes y horarios, reemplazando un proceso manual basado en hojas de Excel y correos internos. Centraliza la información y detecta conflictos de horario antes de guardar una asignación. Maneja dos roles (Coordinador Académico y Administrador) y un modelo de datos en tres capas: catálogos permanentes, periodos académicos y asignaciones por periodo. Las reglas de negocio (sobrecupo, conflictos de aula/docente, unicidad de periodo activo) se validan explícitamente en el backend, mientras que la base de datos solo impone integridad estructural.',
    stack: ['PHP 8.2+', 'Laravel 12', 'MySQL', 'Vite 7', 'Tailwind CSS 4', 'PHPUnit'],
    aporte:
      'Trabajo en equipo (~21 integrantes) — mi aporte se centró exclusivamente en el backend: rutas, controladores y lógica de negocio con Eloquent ORM.',
    link: 'https://github.com/RivJd1/GestionAulas-Backend',
    imagen: imgGestionAulas,
    reverse: false,
  },
  {
    titulo: 'Sistema de facturación en Python',
    subtitulo: 'Programa de facturación',
    descripcion:
      'Sistema de facturación y análisis de ventas desarrollado en equipo con Donovan Turcios, usando Visual Studio Code.',
    stack: ['Python', 'MySQL'],
    aporte: 'Trabajo en equipo con Donovan Turcios — mi aporte se centró en el frontend del sistema.',
    imagen: imgFacturacion,
    reverse: true,
  },
  {
    titulo: 'Gestor de servidores en Python',
    subtitulo: 'Sistema de gestión de servidores',
    descripcion:
      'Proyecto personal centrado en la administración y gestión de servidores pequeños en Linux para hosting de videojuegos. Utiliza una base de datos en Supabase y gestiona actualizaciones para al menos 6 usuarios mediante GitHub Releases. Permite encender el servidor, ver recursos del juego y pagar la mensualidad.',
    stack: ['Python', 'Supabase', 'Linux'],
    aporte: 'Proyecto individual — desarrollado completamente por mí como práctica y entrenamiento en el lenguaje.',
    imagen: imgServidores,
    reverse: false,
  },
  {
    titulo: 'Sistema de renta de carros',
    subtitulo: 'RentCarExpress',
    descripcion:
      'Sistema de escritorio para la gestión de una empresa de renta de vehículos: administra clientes, vehículos, reservas, contratos y pagos, e incluye un dashboard de reportes con ingresos, estado de la flota y actividad reciente.',
    stack: ['C#', 'WinForms', 'AntdUI', 'MySQL'],
    aporte: 'Proyecto individual — desarrollado completamente por mí.',
    imagen: imgRentaCarros,
    reverse: true,
  },
];

export default function Proyectos() {
  return (
    <section className="proyectos">
      <div className="proyectos-heading">
        <h1>Proyectos</h1>
        <p>Trabajos realizados en distintas clases y de forma personal</p>
      </div>
      <div className="proyectos-list">
        {proyectos.map((proyecto) => (
          <ProjectPanel
            key={proyecto.titulo}
            titulo={proyecto.titulo}
            subtitulo={proyecto.subtitulo}
            descripcion={proyecto.descripcion}
            aporte={proyecto.aporte}
            reverse={proyecto.reverse}
            imagen={proyecto.imagen}
            stack={proyecto.stack}
            link={proyecto.link}
          />
        ))}
      </div>
    </section>
  );
}
