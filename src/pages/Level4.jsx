import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/Level3.css'; // Riutilizziamo lo stile del livello 3

function Level4() {
  // Stato per gestire la simulazione (0 = Intro, 1 = Centralizzato, 2 = Decentralizzato)
  const [step, setStep] = useState(0);
  
  // Stato del Registro Centralizzato (Banca)
  const [bankLedger, setBankLedger] = useState([
    "Anna ha 10 BTC",
    "Mario ha 0 BTC"
  ]);
  const [bankHacked, setBankHacked] = useState(false);

  // Stato del Registro Distribuito (3 Nodi)
  const [nodes, setNodes] = useState([
    { id: 1, data: "Anna: 10 BTC", status: "ok" },
    { id: 2, data: "Anna: 10 BTC", status: "ok" },
    { id: 3, data: "Anna: 10 BTC", status: "ok" }
  ]);

  // Funzione per hackerare la Banca
  const hackBank = () => {
    setBankLedger([
      "Anna ha 10 BTC",
      "Anche Mario ha 10 BTC (HACKER)"
    ]);
    setBankHacked(true);
  };

  // Funzione per tentare di hackerare un Nodo Bitcoin
  const hackNode = (nodeId) => {
    // 1. Modifichiamo il nodo attaccato
    const newNodes = nodes.map(node => {
      if (node.id === nodeId) {
        return { ...node, data: "Anna: 1000 BTC", status: "error" };
      }
      return node;
    });
    setNodes(newNodes);

    // 2. Il meccanismo di consenso rileva l'errore dopo 1.5 secondi
    setTimeout(() => {
      const fixedNodes = newNodes.map(node => {
        if (node.id === nodeId) {
          return { ...node, data: "Anna: 10 BTC", status: "corrected" };
        }
        return node;
      });
      setNodes(fixedNodes);
    }, 1500);
  };

  return (
    <div className="container">
      <div className="level3-back-link">
        <Link to="/">← Torna alla Mappa</Link>
      </div>

      <div className="lesson-content">
        <h1>4. Il Registro Distribuito 📚</h1>

        <p>
          Nel livello precedente abbiamo visto come Anna potesse firmare digitalmente una transazione per Mario.
          Ma qui sorge un problema enorme, unico del mondo digitale.
        </p>

        <div className="level3-concept-box">
          <strong>Il Problema della "Doppia Spesa" (Double Spending):</strong><br/>
          Se invii una foto via email a un amico, tu conservi comunque la copia originale.
          Con i soldi, questo sarebbe disastroso. Se Anna manda 1 BTC a Mario, quel BTC deve <strong>sparire</strong> dal portafoglio di Anna.
          Se Anna potesse fare "copia-incolla" con i bitcoin come fa con le foto, la moneta non avrebbe alcun valore.
        </div>

        <p>
          Chi tiene traccia di chi possiede cosa? Chi garantisce che Anna non abbia già speso quel bitcoin ieri per comprarsi una pizza?
          Esistono due modi per gestire questo "Libro Mastro" (Ledger).
        </p>

        {/* SIMULAZIONE 1: IL MODELLO BANCA */}
        <div className="level3-wallet-zone">
          <div className="level3-wallet-header">
            <h3>🏦 1. Il Vecchio Mondo: Registro Centralizzato (Banca)</h3>
          </div>
          <div className="level3-wallet-content">
            <p>
              La Banca tiene un unico file Excel (Database) nei suoi server. Solo la Banca può aggiornarlo.
              Noi ci fidiamo che le Banche non barino e che i loro server siano sicuri.
            </p>
            
            <div className="level3-keys-container">
              <div className="level3-key-block" style={{ width: '100%', borderColor: bankHacked ? '#ff4444' : '#444' }}>
                <label className="level3-key-label">DATABASE DELLA BANCA:</label>
                {bankLedger.map((line, i) => (
                  <div key={i} className="level3-key-value" style={{ marginBottom: '5px' }}>
                    {line}
                  </div>
                ))}
              </div>
            </div>

            {!bankHacked ? (
              <button onClick={hackBank} className="level3-sign-button" style={{ backgroundColor: '#ff4444' }}>
                👨‍💻 Simula Attacco Hacker al Server
              </button>
            ) : (
              <div className="level3-result level3-result-invalid">
                <h2>⚠️ SISTEMA COMPROMESSO</h2>
                <p>
                  L'hacker è entrato nel server centrale. Ha modificato il saldo. 
                  Nessuno può accorgersene perché esiste <strong>una sola versione</strong> della verità.
                </p>
              </div>
            )}
          </div>
        </div>
        <p></p>
        <p>
          Bitcoin risolve il problema eliminando il centro di controllo. Non c'è una banca. Non c'è nessun organo in comando.
          C'è una rete di migliaia di computer (Nodi) ognuno con lo stesso valore/potere decisionale.
        </p>

        {/* SIMULAZIONE 2: IL MODELLO BITCOIN */}
        <div className="level3-verifier-zone">
          <div className="level3-verifier-header">
            <h3>🌐 2. La Soluzione: Registro Distribuito (P2P)</h3>
          </div>
          <div className="level3-verifier-content">
            <p>
              In Bitcoin, <strong>tutti hanno una copia</strong> del registro.
              Se Anna prova a modificare il registro sul suo computer (o su un nodo che controlla) per spendere due volte gli stessi bitcoin,
              gli altri nodi se ne accorgono.
            </p>

            {/* Visualizziamo 3 Nodi usando le classi esistenti */}
            <div className="level3-keys-container">
              {nodes.map((node) => (
                <div 
                  key={node.id} 
                  className="level3-key-block"
                  style={{ 
                    border: node.status === 'error' ? '2px solid #ff4444' : node.status === 'corrected' ? '2px solid #00d1b2' : '1px solid #444',
                    transition: 'all 0.3s'
                  }}
                >
                  <label className="level3-key-label">
                    NODO {node.id} {node.status === 'error' && '(Sotto attacco)'}
                  </label>
                  <div className="level3-key-value">
                    {node.data}
                  </div>
                  {node.status === 'ok' && (
                    <button 
                      onClick={() => hackNode(node.id)}
                      style={{ 
                        marginTop: '10px', 
                        padding: '5px 10px', 
                        fontSize: '0.8rem', 
                        background: '#333', 
                        border: '1px solid #555', 
                        color: 'white', 
                        cursor: 'pointer',
                        width: '100%'
                      }}
                    >
                      Tenta Frode
                    </button>
                  )}
                  {node.status === 'error' && <span style={{color: '#ff4444', fontSize: '0.8rem'}}>Rilevamento...</span>}
                  {node.status === 'corrected' && <span style={{color: '#00d1b2', fontSize: '0.8rem'}}>✅ Corretto dalla rete</span>}
                </div>
              ))}
            </div>

            <p>
              <strong>Cosa è successo?</strong> Hai provato a cambiare il registro solo su un nodo. 
              Gli altri nodi hanno subito confrontato le loro copie, hanno visto che quella modificata era diversa dalla maggioranza, 
              e l'hanno rifiutata/sovrascritta. La verità in Bitcoin è ciò che dice la maggioranza, come una sorta di democrazia digitale distribuita.
            </p>

          </div>
        </div>

        <hr className="level3-divider" />
        
        <p>
          Ora sappiamo che esiste un registro condiviso. Ma come fanno questi nodi a mettersi d'accordo su quale sia l'ordine giusto delle transazioni 
          senza impazzire? E come vengono raggruppate queste transazioni?
          <br/><br/>
          È il momento di costruire i <strong>Blocchi</strong>.
        </p>

        <Link to="/" className="btn-next">Ho capito, andiamo al Livello 5 →</Link>
      </div>
    </div>
  );
}

export default Level4;