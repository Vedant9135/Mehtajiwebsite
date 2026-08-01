/**
 * Security utility for storing encrypted user identifiers.
 * Uses AES-GCM encryption with SHA-256 key derivation to match desktop app standards.
 */

const APP_SECRET = "Bbjsekvrbyckbur7wu4gfwik47ikwtuiyg&%7gukf7gbyuuk67t7";
const DB_NAME = "MahetajiSecureStorage";
const STORE_NAME = "security_vault";

// Initialize IndexedDB
const initDB = (): Promise<IDBDatabase> => {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, 1);
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
};

/**
 * Encrypts and stores the User UID in IndexedDB
 */
export const storeSecureUID = async (uid: string) => {
    try {
        const encoder = new TextEncoder();
        const data = encoder.encode(uid);

        // 1. Derive key from APP_SECRET using SHA-256
        const secretBuffer = encoder.encode(APP_SECRET);
        const keyHash = await crypto.subtle.digest('SHA-256', secretBuffer);
        const key = await crypto.subtle.importKey(
            'raw',
            keyHash,
            { name: 'AES-GCM' },
            false,
            ['encrypt']
        );

        // 2. Generate IV (96-bit for GCM)
        const iv = crypto.getRandomValues(new Uint8Array(12));

        // 3. Encrypt UID
        const ciphertext = await crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            key,
            data
        );

        // 4. Store in IndexedDB
        const db = await initDB();
        const transaction = db.transaction(STORE_NAME, 'readwrite');
        const store = transaction.objectStore(STORE_NAME);

        // Convert to arrays for storage
        const encryptedObj = {
            iv: Array.from(iv),
            data: Array.from(new Uint8Array(ciphertext)),
            timestamp: Date.now(),
            isEncrypted: true
        };

        store.put(encryptedObj, 'auth_uid');
        console.log('[Security] Encrypted UID stored successfully');
    } catch (error) {
        console.error('[Security] Encryption failed:', error);
    }
};

/**
 * Retrieves the encrypted UID (if needed for verification)
 */
export const getSecureUID = async (): Promise<any> => {
    try {
        const db = await initDB();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction(STORE_NAME, 'readonly');
            const store = transaction.objectStore(STORE_NAME);
            const request = store.get('auth_uid');
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    } catch (error) {
        return null;
    }
};

/**
 * Retrieves the encrypted UID as a single hex string for license keys
 */
export const getSecureUIDString = async (): Promise<string> => {
    const data: any = await getSecureUID();
    if (!data) return 'NO-UID';
    
    const ivHex = data.iv.map((b: number) => b.toString(16).padStart(2, '0')).join('');
    const dataHex = data.data.map((b: number) => b.toString(16).padStart(2, '0')).join('');
    
    // Using a portion of the encrypted data to keep the key manageable
    return `${ivHex}${dataHex}`.substring(0, 16).toUpperCase();
};

/** Converts a Uint8Array to URL-safe base64 (no padding). */
const toBase64Url = (bytes: Uint8Array): string => {
    let binary = '';
    for (const b of bytes) binary += String.fromCharCode(b);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

/**
 * Encrypts a plaintext license key using AES-256-GCM with the shared APP_SECRET.
 * Returns a compact base64url string: iv (12 bytes) || ciphertext+tag.
 * The desktop app can decrypt this with the same secret.
 */
export const encryptLicenseKey = async (plaintext: string): Promise<string> => {
    const encoder = new TextEncoder();

    // Derive AES-256 key from a dedicated license secret
    const LICENSE_SECRET = 'hdggy7d6ghquipqnmzbcvx63';
    const keyHash = await crypto.subtle.digest('SHA-256', encoder.encode(LICENSE_SECRET));
    const key = await crypto.subtle.importKey(
        'raw', keyHash, { name: 'AES-GCM' }, false, ['encrypt']
    );

    const iv = crypto.getRandomValues(new Uint8Array(12));
    const ciphertext = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv }, key, encoder.encode(plaintext)
    );

    // Concatenate iv + ciphertext (which already includes the 16-byte GCM auth tag)
    const combined = new Uint8Array(iv.length + ciphertext.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(ciphertext), iv.length);

    return toBase64Url(combined);
};
