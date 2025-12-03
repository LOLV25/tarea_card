import './App.css'
import Header from './Componentes/Header.jsx';
import ProfileList from './Componentes/ProfileList.jsx';
import "./Estilos/Card.css";

function App() {

  return (
    <div className="app-container">
      <Header titulo="ProfileCard App 👤" />
      <ProfileList/>
    </div>
  )
}

export default App;
