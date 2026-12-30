import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

// US057 - a palavra-passe nunca é guardada: guarda-se "salt:hash" (scrypt, do módulo crypto do Node)
export function hashPassword(password) {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
}

export function verifyPassword(password, stored) {
    const [salt, hash] = stored.split(':');
    const attempt = scryptSync(password, salt, 64);
    return timingSafeEqual(attempt, Buffer.from(hash, 'hex'));
}
