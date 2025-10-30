import React, { useState } from 'react';

function App() {
  const [ciudadBusqueda, setCiudadBusqueda] = useState('');

  const ciudades = [
    {
      nombre: "Cancún",
      humedad: "30%",
      viento: "12 km/h",
      temperatura: "28°",
      estado: "Soleado",
      pronostico: ["Lunes 29°", "Martes 24°", "Miércoles 27°"]
    },
    {
      nombre: "Los Cabos",
      humedad: "35%",
      viento: "15 km/h",
      temperatura: "25°",
      estado: "Medio Nublado",
      pronostico: ["Lunes 27°", "Martes 28°", "Miércoles 30°"]
    },
    {
      nombre: "Chetumal",
      humedad: "25%",
      viento: "16 km/h",
      temperatura: "26°",
      estado: "Medio Nublado",
      pronostico: ["Lunes 32°", "Martes 25°", "Miércoles 29°"]
    },
    {
      nombre: "Mérida",
      humedad: "10%",
      viento: "9 km/h",
      temperatura: "35°",
      estado: "Soleado",
      pronostico: ["Lunes 33°", "Martes 34°", "Miércoles 30°"]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para buscar una ciudad
    console.log("Buscando:", ciudadBusqueda);
    setCiudadBusqueda('');
  };

  return (
    <div className="container">
      <header>
        <h1>App Clima</h1>
        <h2>Clima de Hoy</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Buscar ciudad..."
            value={ciudadBusqueda}
            onChange={(e) => setCiudadBusqueda(e.target.value)}
          />
          <input type="submit" value="Buscar Ciudad" />
        </form>
      </header>

      <div className="grid-ciudades">
        {ciudades.map((ciudad, index) => (
          <div className="ciudad-card" key={index}>
            <h3>{ciudad.nombre}</h3>
            <p>Humedad {ciudad.humedad} | Viento: {ciudad.viento}</p>
            <div className="separador"></div>
            <div className="clima-principal">
              <span className="temperatura-grande">{ciudad.temperatura}</span>
              <span className="estado-destacado">{ciudad.estado}</span>
            </div>
            <div className="pronostico-dias">
              {ciudad.pronostico.map((dia, i) => (
                <span key={i}>{dia}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <footer>
        <p>App Clima Equipo 2 &copy; 2025</p>
      </footer>
    </div>
  );
}

export default App;