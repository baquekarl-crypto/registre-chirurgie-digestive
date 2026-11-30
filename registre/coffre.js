'use strict';

const registerVault = (() => {
  const storageKey = 'digestive-register.encrypted-vault.v1';
  const deviceDatabase = 'digestive-register.device-unlock.v1';
  const iterations = 600000;
  const betaKey = 'digestive-register.beta.v1';
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let storedBeta;

  function encode(bytes) {
    let binary = '';
    for (let offset = 0; offset < bytes.length; offset += 8192) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
    }
    return btoa(binary);
  }

  function decode(value) {
    return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
  }

  function legacyData() {
    return localStorage.getItem(storageKey);
  }

  function readBeta() {
    storedBeta = localStorage.getItem(betaKey);
    return storedBeta ? parseBackup(storedBeta) : null;
  }

  function serialize(snapshot) {
    return JSON.stringify({ format: 'registre-digestif-beta', ...snapshot });
  }

  function parseBackup(text) {
    const snapshot = JSON.parse(text);
    if (snapshot.format !== 'registre-digestif-beta') throw new Error('Format de sauvegarde inconnu');
    return checkSnapshot(snapshot);
  }

  function save(snapshot) {
    if (localStorage.getItem(betaKey) !== storedBeta) throw new Error('Le registre a changé dans un autre onglet');
    const next = serialize(snapshot);
    localStorage.setItem(betaKey, next);
    storedBeta = next;
  }

  async function derive(passphrase, salt) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, material,
      { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }

  function parseEnvelope(text) {
    const envelope = JSON.parse(text);
    if (envelope.format !== 'registre-digestif' || envelope.version !== 1 || envelope.iterations !== iterations) {
      throw new Error('Sauvegarde incompatible');
    }
    const salt = decode(envelope.salt);
    const iv = decode(envelope.iv);
    if (salt.length !== 16 || iv.length !== 12) throw new Error('Sauvegarde invalide');
    return { salt, iv, ciphertext: envelope.ciphertext };
  }

  async function decryptSnapshot(key, { iv, ciphertext }) {
    const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, decode(ciphertext));
    const snapshot = JSON.parse(decoder.decode(plaintext));
    return checkSnapshot(snapshot);
  }

  function checkSnapshot(snapshot) {
    const strings = ['first', 'last', 'birth', 'date', 'act', 'role'];
    if (snapshot.version !== 1 || !Array.isArray(snapshot.cases) || !snapshot.settings ||
        typeof snapshot.settings !== 'object' || Array.isArray(snapshot.settings) ||
        !snapshot.cases.every((entry) => entry && strings.every((field) => typeof entry[field] === 'string') &&
          Array.isArray(entry.steps) && Array.isArray(entry.outcomes) &&
          (entry.photoIds === undefined || (Array.isArray(entry.photoIds) && entry.photoIds.every((id) => typeof id === 'string'))))) {
      throw new Error('Contenu incompatible');
    }
    return snapshot;
  }

  async function recoverLegacy(text, passphrase) {
    const envelope = parseEnvelope(text);
    const key = await derive(passphrase, envelope.salt);
    return decryptSnapshot(key, envelope);
  }

  function deviceKey(mode, action) {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(deviceDatabase, 1);
      request.onupgradeneeded = () => request.result.createObjectStore('unlock');
      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        try {
          const transaction = db.transaction('unlock', mode);
          const operation = action(transaction.objectStore('unlock'));
          transaction.oncomplete = () => { db.close(); resolve(operation.result); };
          transaction.onabort = () => { db.close(); reject(transaction.error); };
        } catch (error) {
          db.close();
          reject(error);
        }
      };
    });
  }

  async function recoverRemembered() {
    const text = legacyData();
    if (!text) return null;
    const remembered = await deviceKey('readonly', (store) => store.get('vault'));
    if (!remembered) return null;
    const envelope = parseEnvelope(text);
    if (remembered.salt !== encode(envelope.salt)) return null;
    const snapshot = await decryptSnapshot(remembered.key, envelope);
    if (legacyData() !== text) throw new Error('Le registre a changé dans un autre onglet');
    return snapshot;
  }

  return { readBeta, legacyData, save, serialize, parseBackup, recoverLegacy, recoverRemembered };
})();
