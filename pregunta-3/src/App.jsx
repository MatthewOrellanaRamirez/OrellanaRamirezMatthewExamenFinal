import { useEffect, useState } from 'react';

function App() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerUniversidades = async () => {
      try {
        setCargando(true);
        setError(null);

        // API de referencia: http://universities.hipolabs.com/search?country=Peru
        const respuesta = await fetch('/api/universidades');

        if (!respuesta.ok) {
          throw new Error(`Error HTTP: ${respuesta.status}`);
        }

        const datos = await respuesta.json();
        setUniversidades(datos);
      } catch (err) {
        setError('No se pudo cargar la lista de universidades. Intenta nuevamente.');
        console.error(err);
      } finally {
        setCargando(false);
      }
    };

    obtenerUniversidades();
  }, []);

  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div style={{ maxWidth: '800px', margin: '2rem auto', fontFamily: 'Arial, sans-serif', padding: '0 1rem' }}>
      <h1>Universidades del Perú</h1>

      <input
        type="text"
        placeholder="Buscar universidad por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{
          width: '100%',
          padding: '0.6rem',
          marginBottom: '1rem',
          fontSize: '1rem',
          boxSizing: 'border-box',
        }}
      />

      {cargando && <p>Cargando...</p>}
      {error && <p style={{ color: '#b91c1c', fontWeight: 'bold' }}>{error}</p>}

      {!cargando && !error && (
        <>
          <p><strong>Resultados encontrados:</strong> {universidadesFiltradas.length}</p>
          <ul>
            {universidadesFiltradas.map((uni, index) => (
              <li key={`${uni.name}-${index}`} style={{ marginBottom: '0.75rem' }}>
                <strong>{uni.name}</strong> — {uni.country}
                {uni.web_pages && uni.web_pages[0] && (
                  <>
                    {' | '}
                    <a href={uni.web_pages[0]} target="_blank" rel="noreferrer">
                      {uni.web_pages[0]}
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;