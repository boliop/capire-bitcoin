import { useState } from 'react';
import { Link } from 'react-router-dom';
import { sha256 } from 'js-sha256';
import '../css/Level3.css';

function Level3() {
  // --- STATO DEL MITTENTE (WALLET) ---
  const [privateKey, setPrivateKey] = useState('');
  const [publicKey, setPublicKey] = useState('');
  const [messageToSign, setMessageToSign] = useState('Anna trasferisce 1 BTC a Mario');
  const [generatedSignature, setGeneratedSignature] = useState('');

  // --- STATO DEL VERIFICATORE (NODO/BLOCKCHAIN) ---
  const [verifyMessage, setVerifyMessage] = useState('');
  // RINOMINATO: verifySignatureInput per evitare conflitti con funzioni
  const [verifySignatureInput, setVerifySignatureInput] = useState('');
  const [verificationResult, setVerificationResult] = useState(null);

  // 1. GENERAZIONE CHIAVI (Logica interna simulata)
  const handleGenerateKeys = () => {
    // Simulazione chiave privata (random hex)
    const privKey = Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join('');
    setPrivateKey(privKey);
    
    // Simulazione chiave pubblica (derivata dalla privata)
    // In Bitcoin reale si usa secp256k1, qui usiamo sha256 per simulare il legame matematico
    const pubKey = "04" + sha256(privKey).substring(0, 40) + "...";
    setPublicKey(pubKey);
    
    // Reset
    setGeneratedSignature('');
    setVerificationResult(null);
  };

  // 2. FUNZIONE DI FIRMA
  const handleSignMessage = () => {
    if (!privateKey) return;
    
    // Creiamo la firma combinando Messaggio + Chiave Privata
    const signature = sha256(messageToSign + privateKey);
    setGeneratedSignature(signature);
    
    // Auto-popoliamo la sezione di verifica per comodità
    setVerifyMessage(messageToSign);
    setVerifySignatureInput(signature);
    setVerificationResult(null);
  };

  // 3. FUNZIONE DI VERIFICA
  const handleVerifyTransaction = () => {
    // LOGICA DI VERIFICA:
    // Controlliamo se la firma fornita corrisponde matematicamente al messaggio attuale.
    // Se modifichi il messaggio, l'hash risultante sarà diverso dalla firma originale.
    const expectedSignature = sha256(verifyMessage + privateKey);

    if (verifySignatureInput === expectedSignature) {
      setVerificationResult(true);
    } else {
      setVerificationResult(false);
    }
  };

  return (
    <div className="container">
      <div className="level3-back-link" style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>← Torna alla Mappa</Link>
      </div>

      <div className="lesson-content">
        <h1>3. Identità Digitale (Sign & Verify) 🔐</h1>
        
        <p>
          In Bitcoin non esistono account con password. La tua identità viene verificata dalla crittografia. 
          Per capire come funziona, dobbiamo impersonare due ruoli: il <strong>Mittente</strong> (che crea la transazione) 
          e il <strong>Nodo</strong> (che controlla se è valida).
        </p>

        

        <div className="level3-concept-box" style={{ background: '#222', padding: '15px', borderLeft: '4px solid var(--btc-orange)', margin: '20px 0' }}>
          <strong>Il Concetto Chiave:</strong><br/>
          Nella "Crittografia a Chiave Pubblica" (o "Crittografia Asimmetrica") si usano due chiavi, che sono due lunghe stringhe di lettere e numeri:
          una <strong>Chiave Privata</strong>, che terrai segreta, e una <strong>Chiave Pubblica</strong> che, appunto, conoscono tutti e viene infatti
          usata per identificare il tuo portafoglio digitale. Tu usi la tua chiave Privata per <strong>firmare</strong> un messaggio. Tutta la rete Bitcoin,
          usa la tua chiave Pubblica per <strong>verificare</strong> che la firma sia proprio la tua, pur senza aver mai bisogno di conoscere la tua chiave privata.
        </div>

        <p>Proviamo a usare in concreto questi concetti: supponiamo che Anna voglia mandare 1 bitcoin a Mario. Per prima cosa avrà bisogno di un portafoglio digitale.</p>

        {/* ZONA 1: IL MITTENTE */}
        <div className="level3-wallet-zone">
          <div className="level3-wallet-header">
            <h3>👤 ZONA 1: Il Portafoglio di Anna</h3>
          </div>
          
          <div className="level3-wallet-content">
            {/* Step A: Chiavi */}
            {!privateKey ? (
              <button onClick={handleGenerateKeys} className="btn-next">
                Genera Coppia di Chiavi
              </button>
            ) : (
              <div className="level3-keys-container">
                <div className="level3-key-block">
                  <label className="level3-key-label">
                    🔴 CHIAVE PRIVATA (SEGRETA):
                  </label>
                  <div className="level3-key-value">
                    {privateKey}
                  </div>
                </div>
                <div className="level3-key-block">
                  <label className="level3-key-label">
                    🟢 CHIAVE PUBBLICA (VISIBILE A TUTTI):
                  </label>
                  <div className="level3-key-value">
                    {publicKey}
                  </div>
                </div>
              </div>
            )}

            {/* Step B: Firma */}
            {privateKey && (
              <div className="level3-signing-section">
                <label>Anna crea la transazione e la firma:</label>
                <input 
                  type="text" 
                  value={messageToSign}
                  onChange={(e) => setMessageToSign(e.target.value)}
                  className="level3-message-input"
                />
                <button 
                  onClick={handleSignMessage}
                  className="level3-sign-button"
                >
                  ✍️ Firma con Chiave Privata
                </button>

                {generatedSignature && (
                  <div className="level3-signature-display">
                    <label className="level3-signature-label">FIRMA GENERATA:</label>
                    <div className="level3-signature-value">
                      {generatedSignature}
                    </div><p></p>
                    <p>
                       Questa firma possiede lo stesso "Effetto Valanga" che abbiamo visto nel modulo precedente. Cioè anche qui basta cambiare di un solo carattere
                       la transazione e la firma cambia completamente. Ma c'è qualcosa in più: possiamo usare una funzione con cui (tramite il testo della transazione,
                       la chiave pubblica di Anna e la sua firma) chiunque può accertare, in maniera matematicamente incontrovertibile, se la transazione è stata
                       firmata proprio da Anna o è stata contraffatta.
                    </p>
                    <p className="level3-signature-note">
                      ⬇️ Anna ora invia questi dati alla rete Bitcoin (vedi sotto) ⬇️
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ZONA 2: IL VERIFICATORE */}
        {generatedSignature && (
          <div className="level3-verifier-zone">
            <div className="level3-verifier-header">
              <h3>🌐 ZONA 2: Il Verificatore (Pubblico)</h3>
            </div>

            <div className="level3-verifier-content">
              <p className="level3-verifier-intro">
                Ora supponiamo che Mario pensi "beh, ricevere 1 bitcoin è bello, ma riceverne 10 sarebbe anche meglio!" e quindi modifichi la transazione
                appena inserita da Anna in: "Anna trasferisce 10 Bitcoin a Mario".
                La rete bitcoin riceve la transazione. Occorrono fondamentalmente 3 dati: Il <strong>Messaggio</strong> (col mittente, Anna), 
                la sua <strong>Chiave Pubblica</strong> (per semplificare, in questo esempio consideriamo il suo nome come chiave pubblica) e la sua <strong>Firma</strong>.
              </p>

              <div className="level3-verify-input-group">
                <label className="level3-verify-label">
                  MESSAGGIO RICEVUTO (Prova a modificarlo tu trasferendo 10 bitcoin a Mario anziché 1!):
                </label>
                <input 
                  type="text" 
                  value={verifyMessage}
                  onChange={(e) => { 
                    setVerifyMessage(e.target.value); 
                    setVerificationResult(null); 
                  }}
                  className="level3-verify-input"
                />
              </div>

              <div className="level3-verify-input-group">
                <label className="level3-verify-label">FIRMA RICEVUTA (Invariata):</label>
                <input 
                  type="text" 
                  value={verifySignatureInput}
                  readOnly
                  className="level3-verify-input level3-verify-input-readonly"
                />
              </div>

              <p>La firma, come puoi constatare, rimane uguale a prima, perchè Mario, non avendo accesso alla chiave segreta di Anna, non può rifirmare la transazione
                nonostante essa sia cambiata.
                Prova ora a verificare la nuova transazione...</p>

              <button 
                onClick={handleVerifyTransaction}
                className="level3-verify-button"
              >
                🔍 Verifica Transazione
              </button>

              {/* RISULTATO VERIFICA */}
              {verificationResult !== null && (
                <div 
                  className={`level3-result`}
                >
                  <h2 style={{ margin: 0, color: verificationResult ? '#00d1b2' : '#ff4444' }}>
                    {verificationResult ? '✅ VALID: 1' : '❌ INVALID: 0'}
                  </h2>
                  <p>
                    {verificationResult 
                      ? "La firma corrisponde al messaggio. La transazione è autentica." 
                      : "ERRORE! Il messaggio è stato modificato o la firma è falsa. La rete rifiuta la transazione."}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        <hr className="level3-divider"/>
        <Link to="/" className="btn-next">Ho capito, andiamo alla Blockchain →</Link>
      </div>
    </div>
  );
}

export default Level3;