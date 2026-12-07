/**
 * Local Development Persistence Layer (IndexedDB + localStorage)
 *
 * STORAGE CONFIGURATION:
 * - Structured site content, artworks metadata, categories, and settings are
 *   persisted in `localStorage` under `STORAGE_KEY` with fallback defaults.
 * - Uploaded/replaced images (Data URLs / Blobs) are stored in IndexedDB
 *   (`creativeboysonu_media_db`) so large high-resolution assets persist across
 *   reloads without hitting the 5MB localStorage quota.
 * - For production deployments, replace `saveMediaAsset` and `saveSiteData`
 *   with your backend API + object storage (e.g., S3, Cloudinary, Supabase).
 */

const STORAGE_KEY = 'creativeboysonu_site_data_v2';
const DB_NAME = 'creativeboysonu_media_db';
const DB_VERSION = 1;
const STORE_NAME = 'media_assets';

function openMediaDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB is not available in this environment.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveMediaAsset(id, dataUrl) {
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put({ id, dataUrl, updatedAt: Date.now() });
    tx.oncomplete = () => resolve(`idb://${id}`);
    tx.onerror = () => reject(tx.error);
  });
}

export async function getMediaAsset(ref) {
  if (!ref || !ref.startsWith('idb://')) return ref;
  const id = ref.slice('idb://'.length);
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result ? req.result.dataUrl : '');
    req.onerror = () => reject(req.error);
  });
}

export async function deleteMediaAsset(ref) {
  if (!ref || !ref.startsWith('idb://')) return;
  const id = ref.slice('idb://'.length);
  const db = await openMediaDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export function loadSiteData(defaults) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      homeContent: { ...defaults.homeContent, ...(parsed.homeContent || {}) },
      contactInfo: { ...defaults.contactInfo, ...(parsed.contactInfo || {}) },
      shippingInfo: { ...defaults.shippingInfo, ...(parsed.shippingInfo || {}) },
      siteSettings: {
        ...defaults.siteSettings,
        ...(parsed.siteSettings || {}),
        socialLinks: {
          ...defaults.siteSettings.socialLinks,
          ...(parsed.siteSettings?.socialLinks || {}),
        },
      },
      categories: Array.isArray(parsed.categories) && parsed.categories.length
        ? parsed.categories
        : defaults.categories,
      artworks: Array.isArray(parsed.artworks) ? parsed.artworks : defaults.artworks,
    };
  } catch {
    return defaults;
  }
}

export function saveSiteData(data) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function clearSiteData() {
  window.localStorage.removeItem(STORAGE_KEY);
}

/**
 * Converts an uploaded File to a compressed WebP Data URL (max 1600px)
 * so it loads fast and persists cleanly in IndexedDB.
 */
export function fileToOptimizedDataUrl(file, maxDimension = 1600, quality = 0.86) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const webpUrl = canvas.toDataURL('image/webp', quality);
        resolve(webpUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
