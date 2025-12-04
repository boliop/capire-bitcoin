import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calculateHashOrEmpty } from '../js/Level2.js';
import '../css/Level2.css';

function Level2() {
  const [inputText, setInputText] = useState('');
  
  // Calcolo dell'hash in tempo reale
  const hashOutput = calculateHashOrEmpty(inputText);

  return (
    <div className="container">
      <div className="level2-back-link">
        <Link to="/">← Torna alla Mappa</Link>
      </div>

      <div className="lesson-content">
        <h1>2. La Cassaforte Digitale (Hashing) 🔒</h1>
        
        <p>
          Benvenuto nella sala macchine. Prima di parlare di blocchi e catene, dobbiamo capire il mattone fondamentale 
          della sicurezza di Bitcoin: la <strong>Funzione di Hash</strong>.
        </p>
        <p>
          Non preoccuparti, non faremo calcoli complessi. Dobbiamo solo prendere confidenza con l'attrezzo numero uno 
          di Satoshi Nakamoto: la Funzione di Hash, appunto. Senza questa funzione, Bitcoin non potrebbe esistere. 
          È ciò che garantisce che nessuno possa modificare il passato.
        </p>

        <h2>Cos'è un Hash?</h2>
        <p>
          Immagina una "scatola magica" matematica (o un tritacarne digitale). Tu inserisci dei dati da un lato 
          (una parola, un'immagine, l'intera Enciclopedia Britannica) e dall'altro lato esce una stringa di caratteri 
          di lunghezza fissa.
        </p>

        <p>
          Bitcoin usa un algoritmo specifico chiamato <strong>SHA-256</strong> (Secure Hash Algorithm 256-bit). 
          Qualunque cosa tu inserisca, l'output sarà sempre una stringa appunto di 256 bits, che vengono poi raggruppati in 64 caratteri
          esadecimali cioè le cifre da "0" a "9" e le lettere da "a" a "f". Ecco le sue tre leggi fondamentali:
        </p>

        <ul className="level2-list">
          <li>
            <strong>1. Determinismo (o Legge della Coerenza):</strong> La stessa identica ricetta deve dare sempre 
            lo stesso identico risultato. Se inserisci "Ciao", oggi, sul tuo computer, e poi tra 10 anni, su un computer su Marte, 
            l'Hash risultante deve essere identico. Perché serve: perché permette a migliaia di computer in tutto il mondo 
            di avere copie identiche del registro di Bitcoin senza doversi telefonare per controllare. 
            La matematica garantisce che siano sincronizzati.
          </li>
          <li>
            <strong>2. Unidirezionalità:</strong> È facile creare l'hash partendo dai dati, ma è <em>impossibile</em> risalire 
            ai dati partendo dall'hash. È come mischiare i colori: è facile mescolare giallo e blu per fare il verde, 
            ma è impossibile separare il verde per riavere il giallo e il blu originali. Perché serve: perchè protegge le informazioni 
            sensibili e, come vedremo più avanti, è la base del "Mining", cioè la creazione controllata di nuovi bitcoin.
          </li>
          <li>
            <strong>3. Effetto Valanga:</strong> Basta cambiare una virgola nei dati di input per cambiare completamente 
            l'hash in uscita. Se un hacker provasse a cambiare una transazione di 5 anni fa (es. da "Invia a Mario" a 
            "Invia all'Hacker"), l'impronta digitale di quel blocco cambierebbe radicalmente, allertando immediatamente 
            l'intera rete che i dati sono corrotti
          </li>
        </ul>

        <hr className="level2-divider" />

        {/* MINI APP */}
        <div className="level2-lab-container">
          <h3 className="level2-lab-title">⚡ Laboratorio Interattivo - Crea un Hash</h3>
          <p className="level2-lab-intro">
            Anche senza aver scritto nulla, vedrai già un output. Questo perché anche la cosiddetta "stringa vuota" 
            ha un suo hash, che comincia con "e3b0..." Ora scrivi tu qualcosa qui sotto e osserva come cambia 
            l'impronta digitale (Hash).
          </p>

          <div className="level2-input-section">
            <label className="level2-input-label">DATI (Input):</label>
            <input 
              type="text" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Scrivi qui..."
              className="level2-input-field"
            />
          </div>

          <div className="level2-output-section">
            <label className="level2-output-label">HASH SHA-256 (Output):</label>
            <div className="level2-hash-output">
              {hashOutput}
            </div>
          </div>

          {/* Missione Gamification */}
          <div className="level2-mission-box">
            <strong>🎯 Missione:</strong>
            <ul className="level2-mission-list">
              <li>Scrivi la parola <strong>"Bitcoin"</strong> (con la B maiuscola).</li>
              <li>Ora cambia la "B" in "b" minuscola.</li>
              <li>Hai visto come l'Hash è cambiato totalmente? Questo è l'effetto valanga.</li>
              <li>Nota anche quanto è veloce l'algoritmo a calcolare il nuovo hash ad ogni modifica del testo.</li>
            </ul>
          </div>
        </div>
        {/* FINE MINI APP */}

        <h2 className="level2-section-title">A cosa serve in Bitcoin?</h2>
        <p>
          L'Hash è il "nastro adesivo" indistruttibile che tiene insieme la Blockchain. Ogni blocco di transazioni inizia con l'hash del blocco precedente.
          Se qualcuno provasse a manomettere una transazione passata, l'hash di quel blocco sarebbe necessariamente diverso, rompendo quindi il legame
          con tutti i blocchi successivi. Di nuovo, ci addentreremo nei dettagli con moduli successivi.
        </p>

        <p>
          Ma per inviare bitcoin, non basta l'hash. Serve dimostrare che sei tu il proprietario. Devi firmare la tua trasazione proprio come firmi un documento.
          Qui entra in gioco la <strong>Crittografia a Chiave Pubblica</strong>.
        </p>

        <Link to="/" className="btn-next">Ho completato l'esperimento →</Link>
      </div>
    </div>
  );
}

export default Level2;