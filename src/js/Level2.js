import { sha256 } from 'js-sha256';

/**
 * Calcola l'hash SHA-256 di un testo
 * @param {string} text - Il testo da hashare
 * @returns {string} - L'hash SHA-256 risultante
 */
export const calculateHash = (text) => {
  return sha256(text);
};

/**
 * Calcola l'hash anche per stringhe vuote
 * @param {string} text - Il testo da hashare (può essere vuoto)
 * @returns {string} - L'hash SHA-256 risultante
 */
export const calculateHashOrEmpty = (text) => {
  return text ? sha256(text) : sha256('');
};