'use strict';

const interventionPhotos = (() => {
  const database = 'digestive-register.photos.v1';
  let connection;

  function open() {
    if (!connection) {
      connection = new Promise((resolve, reject) => {
        const request = indexedDB.open(database, 1);
        request.onupgradeneeded = () => request.result.createObjectStore('photos');
        request.onsuccess = () => {
          const db = request.result;
          db.onversionchange = () => { db.close(); connection = undefined; };
          resolve(db);
        };
        request.onerror = () => { connection = undefined; reject(request.error); };
      });
    }
    return connection;
  }

  async function transaction(mode, action) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('photos', mode);
      tx.onabort = () => reject(tx.error);
      try {
        const result = action(tx.objectStore('photos'));
        tx.oncomplete = () => resolve(result?.result);
      } catch (error) {
        tx.abort();
        reject(error);
      }
    });
  }

  function get(id) {
    return transaction('readonly', (store) => store.get(id));
  }

  function put(entries) {
    if (!entries.length) return Promise.resolve();
    return transaction('readwrite', (store) => {
      for (const [id, blob] of entries) store.add(blob, id);
    });
  }

  function remove(ids) {
    if (!ids.length) return Promise.resolve();
    return transaction('readwrite', (store) => {
      for (const id of ids) store.delete(id);
    });
  }

  async function normalize(file) {
    const url = URL.createObjectURL(file);
    try {
      const picture = new Image();
      picture.src = url;
      await picture.decode();
      const ratio = Math.min(1, 1600 / Math.max(picture.naturalWidth, picture.naturalHeight));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(picture.naturalWidth * ratio));
      canvas.height = Math.max(1, Math.round(picture.naturalHeight * ratio));
      const context = canvas.getContext('2d', { alpha: false });
      context.fillStyle = '#fff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(picture, 0, 0, canvas.width, canvas.height);
      return await new Promise((resolve, reject) => canvas.toBlob(
        (blob) => blob ? resolve(blob) : reject(new Error('Photo indisponible')), 'image/jpeg', 0.86));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function toDataURL(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  function fromDataURL(text) {
    if (typeof text !== 'string' || !text.startsWith('data:image/jpeg;base64,')) {
      throw new Error('Photo incompatible');
    }
    const bytes = Uint8Array.from(atob(text.slice('data:image/jpeg;base64,'.length)), (char) => char.charCodeAt(0));
    if (bytes.length < 4 || bytes[0] !== 255 || bytes[1] !== 216 || bytes[2] !== 255) {
      throw new Error('Photo invalide');
    }
    return new Blob([bytes], { type: 'image/jpeg' });
  }

  return { get, put, remove, normalize, toDataURL, fromDataURL };
})();
