import ProfileCard from "./ProfileCard";
import "../Estilos/Card.css";
import profiles from "../data/profiles.js";

const ProfileList = () => {
  return (
    <div className="profile-list">
      {profiles.map(profile => (
        <ProfileCard
          key={profile.id}
          nombre={profile.nombre}
          trabajo={profile.trabajo}
          descripcion={profile.descripcion}
        />
      ))}
    </div>
  );
};

export default ProfileList;
