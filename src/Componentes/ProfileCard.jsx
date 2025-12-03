import "../Estilos/Card.css";

function ProfileCard({ nombre, trabajo, descripcion }) {
  return (
    <div className="profile-card">
      <div className="campo">
        <div className="etiqueta"><span className="icono">👤</span> <span>Nombre</span></div>
        <div className="valor">{nombre}</div>
      </div>
      <div className="campo">
        <div className="etiqueta"><span className="icono">💼</span> <span>Trabajo</span></div>
        <div className="valor">{trabajo}</div>
      </div>
      <div className="campo">
        <div className="etiqueta"><span className="icono">📝</span> <span>Descripción</span></div>
        <div className="valor">{descripcion}</div>
      </div>
    </div>
  );
}

export default ProfileCard;
