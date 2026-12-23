import type { AuthUser, JwtPayload } from '../types/auth';

const toBase64Url = (obj: object): string => {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

const fromBase64Url = <T,>(segment: string): T | null => {
  try {
    const base64 = segment.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 ? '='.repeat(4 - (base64.length % 4)) : '';
    const binary = atob(base64 + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json) as T;
  } catch {
    return null;
  }
};

/**
 * Generates a JWT-formatted dummy token (header.payload.signature) for Phase 1 auth.
 */
export const createDummyJwt = (user: AuthUser, rememberMe: boolean): string => {
  const header = { alg: 'HS256', typ: 'JWT' };
  const nowSec = Math.floor(Date.now() / 1000);
  const ttlSeconds = rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 8; // 7 days vs 8 hours

  const payload: JwtPayload = {
    sub: user.id,
    email: user.email,
    name: user.name,
    company: user.company,
    role: user.role,
    iat: nowSec,
    exp: nowSec + ttlSeconds,
  };

  const encodedHeader = toBase64Url(header);
  const encodedPayload = toBase64Url(payload);
  const dummySignature = toBase64Url({ sig: `sp-phase1-${user.id}-${nowSec}` });

  return `${encodedHeader}.${encodedPayload}.${dummySignature}`;
};

export const decodeDummyJwt = (token: string | null): JwtPayload | null => {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  return fromBase64Url<JwtPayload>(parts[1]);
};

export const isJwtValid = (token: string | null): boolean => {
  const payload = decodeDummyJwt(token);
  if (!payload) return false;
  const nowSec = Math.floor(Date.now() / 1000);
  return payload.exp > nowSec;
};
