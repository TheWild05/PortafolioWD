import './SkillCard.css';

export default function SkillCard({ imagen, titulo, descripcion }) {
  return (
    <div className="skill-card">
      <div className="skill-card-image">
        <img src={imagen} alt={titulo} />
      </div>
      <div className="skill-card-body">
        <h3>{titulo}</h3>
        <p>{descripcion}</p>
      </div>
    </div>
  );
}
