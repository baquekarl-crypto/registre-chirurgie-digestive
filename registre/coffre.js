'use strict';

const registerVault = (() => {
  const storageKey = 'digestive-register.encrypted-vault.v1';
  const deviceDatabase = 'digestive-register.device-unlock.v1';
  const iterations = 600000;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  let session = null;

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

  function supported() {
    return Boolean(globalThis.crypto?.subtle && ['https:', 'http:'].includes(location.protocol));
  }

  function read() {
    return localStorage.getItem(storageKey);
  }

  async function derive(passphrase, salt) {
    const material = await crypto.subtle.importKey('raw', encoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, material,
      { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  }

  async function seal(key, salt, snapshot) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoder.encode(snapshot));
    return JSON.stringify({ format: 'registre-digestif', version: 1, iterations,
      salt: encode(salt), iv: encode(iv), ciphertext: encode(new Uint8Array(ciphertext)) });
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
    if (snapshot.version !== 1 || !Array.isArray(snapshot.cases) || !snapshot.settings ||
        typeof snapshot.settings !== 'object' || Array.isArray(snapshot.settings)) {
      throw new Error('Contenu incompatible');
    }
    return snapshot;
  }

  async function unseal(text, passphrase) {
    const envelope = parseEnvelope(text);
    const key = await derive(passphrase, envelope.salt);
    const snapshot = await decryptSnapshot(key, envelope);
    return { key, salt: envelope.salt, snapshot };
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

  async function remember() {
    const current = session;
    if (!current || read() !== current.stored) throw new Error('Coffre indisponible');
    await deviceKey('readwrite', (store) =>
      store.put({ key: current.key, salt: encode(current.salt) }, 'vault'));
  }

  function forget() {
    return deviceKey('readwrite', (store) => store.delete('vault'));
  }

  async function reopen() {
    const text = read();
    if (!text) return null;
    const remembered = await deviceKey('readonly', (store) => store.get('vault'));
    if (!remembered) return null;
    const envelope = parseEnvelope(text);
    if (remembered.salt !== encode(envelope.salt)) return null;
    const snapshot = await decryptSnapshot(remembered.key, envelope);
    if (session) return null;
    if (read() !== text) throw new Error('Le coffre a changé dans un autre onglet');
    session = { key: remembered.key, salt: envelope.salt, stored: text };
    return snapshot;
  }

  async function open(passphrase, backup) {
    const previous = read();
    if (backup && previous) throw new Error('Un coffre existe déjà sur cet appareil');
    const text = backup ?? previous;
    if (text) {
      const { key, salt, snapshot } = await unseal(text, passphrase);
      if (read() !== previous) throw new Error('Le coffre a changé dans un autre onglet');
      if (backup) localStorage.setItem(storageKey, text);
      session = { key, salt, stored: text };
      return snapshot;
    }
    const snapshot = { version: 1, cases: [], settings: {} };
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const key = await derive(passphrase, salt);
    const sealed = await seal(key, salt, JSON.stringify(snapshot));
    if (read() !== previous) throw new Error('Un coffre a été créé dans un autre onglet');
    localStorage.setItem(storageKey, sealed);
    session = { key, salt, stored: sealed };
    return snapshot;
  }

  async function save(snapshot) {
    const current = session;
    if (!current) throw new Error('Coffre verrouillé');
    const sealed = await seal(current.key, current.salt, JSON.stringify(snapshot));
    if (session !== current || read() !== current.stored) throw new Error('Le coffre a changé dans un autre onglet');
    localStorage.setItem(storageKey, sealed);
    current.stored = sealed;
  }

  async function backup(snapshot) {
    const current = session;
    if (!current) throw new Error('Coffre verrouillé');
    return seal(current.key, current.salt, JSON.stringify(snapshot));
  }

  return { supported, read, open, save, backup, remember, forget, reopen, lock: () => { session = null; } };
})();
