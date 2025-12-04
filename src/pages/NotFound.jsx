// src/pages/NotFound.jsx
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
      <h1>404 - Blocco Non Trovato</h1>
      <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>
        Hai deviato dal sentiero. Torna alla Mappa del viaggio.
      </p>
      <Link 
        to="/" 
        style={{ 
          color: 'var(--btc-orange)', 
          marginTop: '30px', 
          display: 'inline-block', 
          textDecoration: 'none',
          fontWeight: 'bold'
        }}
      >
        ← Torna alla Mappa Principale
      </Link>
    </div>
  );
}

export default NotFound;