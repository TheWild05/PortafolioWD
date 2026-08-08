import { useState } from 'react';
import './Contacto.css';

export default function Contacto() {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    mensaje: '',
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Formulario de contacto:', form);
    setEnviado(true);
  };

  return (
    <section className="contacto">
      <h1>Contáctame!</h1>
      <p className="contacto-subtitle">A la orden.</p>

      <form className="contacto-form" onSubmit={handleSubmit}>
        <label>
          Nombre
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Apellido
          <input
            type="text"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Correo
          <input
            type="email"
            name="correo"
            value={form.correo}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Mensaje
          <textarea
            name="mensaje"
            rows={5}
            value={form.mensaje}
            onChange={handleChange}
            required
          />
        </label>

        <button type="submit">Enviar</button>

        {enviado && (
          <p className="contacto-confirmacion">
            ¡Gracias por tu mensaje responderé lo antes posible
          </p>
        )}
      </form>
    </section>
  );
}
