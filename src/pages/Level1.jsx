import { Link } from 'react-router-dom';

function Level1() {
  return (
    <div className="container">
      <div style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ color: 'var(--text-muted)' }}>← Torna alla Mappa</Link>
      </div>

      <div className="lesson-content">
        <h1>1. Benvenuti nella Tana del Bianconiglio 🐇</h1>
        
        <div className="quote">
            "Prendi la pillola azzurra, fine della storia: domani ti sveglierai in camera tua e crederai a quello che vorrai.
            Prendi la pillola rossa, resti nel paese delle meraviglie, e vedrai quant'è profonda la tana del Bianconiglio." — Morpheus

        </div>

        <p>Benvenuto. Probabilmente sei qui perché hai sentito parlare del suo prezzo, o forse perché un amico non smette di parlarne.
          Ma prima di guardare i grafici e quotazioni, o addirittura pensare di investirci i tuoi soldi, devi capire cos'è realmente ciò
          che stai guardando.</p>

        <h2>1. Non è solo "Moneta", è un Protocollo</h2>
	      <p>La maggior parte delle persone vede Bitcoin solo come un asset speculativo (il ticker, o simbolo, "BTC"). Ma questa è solo la punta dell'iceberg.</p>
        <p>Bitcoin, con la "B" maiuscola, è un protocollo informatico, esattamente come:</p>
          <ul>
            <li><strong>SMTP:</strong> Il protocollo che permette di inviare email.</li>
            <li><strong>HTTP:</strong> Il protocollo che ti permette di navigare su questo sito.</li>
            <li><strong>TCP/IP:</strong> La base di Internet.</li>
          </ul>
        <p>La differenza? Bitcoin è il primo protocollo (quantomeno il primo ad aver avuto successo) per il <strong>trasferimento di valore</strong>. È una rete globale, aperta a tutti, che non dorme mai.
          I bitcoin (con la "b" minuscola) sono semplicemente i gettoni che viaggiano su questa rete ultra-sicura.</p>

        <h2>2. Una Storia in Tre Atti</h2>
        <p>Bitcoin non è nato dal nulla. È la soluzione a un problema che i crittografi cercavano di risolvere da decenni.</p>
        <p><strong>Atto I: I Cypherpunks (Anni '90):</strong></p>
        <p>Un gruppo di attivisti, matematici e programmatori sognava una moneta digitale che proteggesse la privacy e fosse libera dal controllo statale.
          Hanno fallito molte volte (DigiCash, E-Gold), ma hanno gettato le basi.</p>
            
        <p><strong>Atto II: L'idea rivoluzionaria (2008-2009)</strong></p>
        <p>Nel 2008, un'entità anonima, Satoshi Nakamoto, pubblica il Whitepaper
          di Bitcoin. Satoshi risolve il problema che aveva bloccato tutti gli altri: trasferire valore in maniera sicura, verificabile e incorruttibile.
          E soprattutto lo fa senza ricorrere all'intervento di un'autorità centrale (una banca, un governo). L'intuizione rivoluzionaria è stata quella di
          distribuire il registro contabile a tutti gli utenti e di legare la "Verità" al costo computazionale. Questo rende il registro impossibile
          da falsificare. (Chiariremo i dettagli nei moduli successivi.)</p>

          <p><strong>Atto III: L'adozione (Oggi)</strong></p>
          <p>Siamo passati dai "soldi per nerd" e dark web a Wall Street. Oggi, giganti come BlackRock e fondi sovrani acquistano Bitcoin tramite ETF.
            Il protocollo ha resistito a ogni attacco ed è ora riconosciuto come "oro digitale".</p>

        <h2>3. Fiat vs. Moneta Sana: Perché Bitcoin è diverso?</h2>
        <p>Per capire Bitcoin, devi capire i soldi che usi ogni giorno (Euro, Dollari).</p>
          <p><strong>La Moneta Fiat (dal latino "che sia fatto"):</strong></p>
          <ul>
            <li>È basata sulla fiducia nel governo/banca centrale che la emette.</li>
            <li>Offerta illimitata: Può essere stampata in quantità infinite (“quantitative easing”), il che diluisce il valore dei tuoi risparmi
              (inflazione) e ne diminuisce quindi il potere d’acquisto.</li>
            <li>È centralizzata e censurabile.</li>
          </ul>
          <p><strong>Lo "Hard Money" (Denaro Solido/Moneta Sana):</strong></p>
            <ul>
                <li>È difficile da produrre e limitato in quantità (come l'Oro).</li>
                <li>Bitcoin è la forma più affidabile di denaro mai creata: ce ne saranno solo 21 milioni. Mai uno di più.</li>
                <li>È incensurabile.</li>
                <li>È governato dalla matematica, non dalla politica.</li>
            </ul>
            

        <hr style={{ border: 0, borderTop: '1px solid #333', margin: '30px 0' }} />

        <p><h3>Pronti per la tana?</h3></p>
        <p>Per comprendere come Bitcoin possa essere "governato dalla matematica" e come possa resistere agli attacchi informatici,
          dobbiamo prima comprendere i suoi primi due strumenti di lavoro che permettono di:</p>
        <ul>
          <li>Creare una firma digitale unica e inalterabile.</li>
          <li>Proteggere le informazioni pur lasciandole visibili.</li>
        </ul>
        Il primo strumento in questa cassetta degli attrezzi è l'Hashing.

        <Link to="/" className="btn-next">Ho capito, andiamo al Livello 2 →</Link>
      </div>
    </div>
  );
}

export default Level1;