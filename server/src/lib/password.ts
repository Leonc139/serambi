import crypto from "node:crypto";

export function hashPassword(password: string): string {
    // 1. Generate a unique random salt (16 bytes) per password / (buat salt acak)
    // Salt adalah teks acak yang dicampurkan ke password sebelum di-hash.
    const salt = crypto.randomBytes(16).toString("hex");

    // 2. Derive a key using a slow key derivation function (scrypt) / (hash password dengan salt)
    const derivedKey = crypto.scryptSync(password, salt, 64).toString("hex");

    // 3. Store salt and hash together /(gabungkan jadi satu teks)
    return `${salt}:${derivedKey}`;
}

export function verifyPassword(password: string, stored: string): boolean {
    // pecah stored salt dan hash
    const [salt, hash] = stored.split(":");
    if (!salt || !hash) return false;

    // buffer = deretan byte mentah
    const keyBuffer = Buffer.from(hash, "hex");
    const derivedBuffer = crypto.scryptSync(password, salt, 64);

    if (keyBuffer.length !== derivedBuffer.length) return false;

    // Constant-time comparison prevents timing attacks / (membandingkan 2 buffer)
    return crypto.timingSafeEqual(keyBuffer, derivedBuffer);
}