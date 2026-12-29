/**
 * Utilidades criptográficas ligeras para el bloqueo de perfiles.
 * El claimToken (UUID) vive exclusivamente en el localStorage del jugador.
 * A Firestore solo enviamos el hash SHA-256 (hex en minúsculas) para evitar
 * exponer el token secreto en el estado público de las cartas.
 */

export function generateClaimToken(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  // UUID v4 formatting
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/**
 * Fallback puro en JS de hash de 256 bits (determinístico) para entornos sin SubtleCrypto (ej. HTTP LAN).
 * Garantiza una cadena hexadecimal en minúsculas de 64 caracteres compatible con las reglas de Firestore.
 */
function fallbackHexHash(input: string): string {
  const seeds = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const h = [...seeds];
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    for (let j = 0; j < h.length; j += 1) {
      h[j] = Math.imul(h[j] ^ (code + j * 31), 0x01000193) >>> 0;
      h[j] = ((h[j] << 5) | (h[j] >>> 27)) >>> 0;
    }
  }
  return h.map((val) => val.toString(16).padStart(8, '0')).join('');
}

export async function hashClaimToken(token: string): Promise<string> {
  const normalized = token.trim();
  if (
    typeof crypto !== 'undefined' &&
    crypto.subtle &&
    typeof TextEncoder !== 'undefined'
  ) {
    try {
      const encoded = new TextEncoder().encode(`pinta-bardo-mazo-a:${normalized}`);
      const digest = await crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(digest), (b) =>
        b.toString(16).padStart(2, '0')
      ).join('');
    } catch {
      return fallbackHexHash(`pinta-bardo-mazo-a:${normalized}`);
    }
  }
  return fallbackHexHash(`pinta-bardo-mazo-a:${normalized}`);
}
