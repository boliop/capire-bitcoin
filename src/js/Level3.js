import { sha256 } from 'js-sha256';

/**
 * Genera una coppia di chiavi (simulata)
 * @returns {Object} - Oggetto con privateKey e publicKey
 */
export const generateKeyPair = () => {
  const randomSecret = Array.from(
    { length: 64 }, 
    () => Math.floor(Math.random() * 16).toString(16)
  ).join('');
  
  const simulatedPubKey = "04" + sha256(randomSecret).substring(0, 40) + "...";
  
  return {
    privateKey: randomSecret,
    publicKey: simulatedPubKey
  };
};

/**
 * Firma un messaggio con la chiave privata
 * @param {string} message - Il messaggio da firmare
 * @param {string} privateKey - La chiave privata
 * @returns {string} - La firma generata
 */
export const signMessage = (message, privateKey) => {
  if (!privateKey || !message) return '';
  return sha256(message + privateKey);
};

/**
 * Verifica se una firma è valida
 * @param {string} message - Il messaggio da verificare
 * @param {string} signature - La firma da verificare
 * @param {string} privateKey - La chiave privata (in una vera implementazione sarebbe la pubblica)
 * @returns {boolean} - true se valida, false altrimenti
 */
export const verifySignature = (message, signature, privateKey) => {
  const expectedSignature = sha256(message + privateKey);
  return signature === expectedSignature;
};