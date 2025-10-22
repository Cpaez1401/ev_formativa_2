import logo from './logo.svg';
import './App.css';
import Barra from './Componentes/Navbar';
import Ban from './Componentes/Banner';

function App() {
  return (
    <div className="App">
      <Barra />
      <div className= 'container'>
        <Ban/>  
        </div>
    </div>
  );
}

export default App;
