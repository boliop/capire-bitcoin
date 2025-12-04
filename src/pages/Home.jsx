import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="container">
      <header>
        <h1>Capire Bitcoin, finalmente!</h1>
        <p className="subtitle">Dalla Tana del Bianconiglio alla Blockchain.<br/>Un viaggio interattivo in 10 livelli.</p>
      </header>

      <div className="timeline">
        {/* LIVELLO 1: ATTIVO */}
        <Link to="/level1">
            <div className="level-card active">
                <div className="level-status">1</div>
                <h3>La Tana del Bianconiglio 🐇</h3>
                <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Cos'è davvero Bitcoin? Protocollo vs Moneta.</p>
            </div>
        </Link>

        {/* LIVELLO 2: BLOCCATO */}
        <Link to="/level2">
          <div className="level-card active"> {/* Cambiato da locked a active */}
            <div className="level-status">2</div>
            <h3>La Cassaforte Digitale (Hashing)</h3>
            <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Come si crea un'impronta digitale indistruttibile.</p>
          </div>
        </Link>

        {/* LIVELLO 3: ORA ATTIVO PER TEST */}
        <Link to="/level3">
          <div className="level-card active">
            <div className="level-status">3</div>
            <h3>Identità e Chiavi 🔑</h3>
            <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Not your keys, not your coins.</p>
          </div>
        </Link>

        {/* LIVELLO 4: ORA ATTIVO PER TEST */}
        <Link to="/level4">
          <div className="level-card active">
            <div className="level-status">4</div>
            <h3>Il registro Distribuito 📚</h3>
            <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>Perchè la Blockchain?</p>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Home;