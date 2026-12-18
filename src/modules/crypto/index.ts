import { getCrypto } from '../../utils/crypto.util';
import { cryptoValidation } from './validation.part';

const cryptoObj = getCrypto();

const URL_SAFE_ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-';

const getRandomBytes = (length: number): Uint8Array => {
  const bytes = new Uint8Array(length);
  if (cryptoObj?.getRandomValues) {
    cryptoObj.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytes;
};

export const crypto = {
  generateUuid: (): string => {
    if (cryptoObj?.randomUUID) return cryptoObj.randomUUID();
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  },

  uuidV7: (): string => {
    const bytes = getRandomBytes(16);
    const now = Date.now();
    bytes[0] = (now / 2 ** 40) & 0xff;
    bytes[1] = (now / 2 ** 32) & 0xff;
    bytes[2] = (now / 2 ** 24) & 0xff;
    bytes[3] = (now / 2 ** 16) & 0xff;
    bytes[4] = (now / 2 ** 8) & 0xff;
    bytes[5] = now & 0xff;
    bytes[6] = (bytes[6] & 0x0f) | 0x70;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  },

  generateId: (length: number = 21): string => {
    const bytes = getRandomBytes(length);
    let id = '';
    for (let i = 0; i < length; i++) {
      id += URL_SAFE_ALPHABET[bytes[i] & 63];
    }
    return id;
  },

  toBase64: (data: string): string =>
    typeof Buffer !== 'undefined'
      ? Buffer.from(data).toString('base64')
      : btoa(data),

  fromBase64: (data: string): string =>
    typeof Buffer !== 'undefined'
      ? Buffer.from(data, 'base64').toString('utf-8')
      : atob(data),

  toBase64Url: (data: string): string =>
    crypto.toBase64(data).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''),

  fromBase64Url: (data: string): string => {
    const base64 = data.replace(/-/g, '+').replace(/_/g, '/');
    const pad = base64.length % 4 === 0 ? '' : '='.repeat(4 - (base64.length % 4));
    return crypto.fromBase64(base64 + pad);
  },

  hash: async (data: string, salt: string = ''): Promise<string> => {
    const saltedData = data + salt;
    const subtle = cryptoObj?.subtle;

    if (subtle) {
      const encoder = new TextEncoder();
      const msgUint8 = encoder.encode(saltedData);
      const hashBuffer = await subtle.digest('SHA-256', msgUint8);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }

    const nodeCrypto = await import('node:crypto');
    return nodeCrypto
      .createHash('sha256')
      .update(saltedData, 'utf8')
      .digest('hex');
  },

  hmac: async (data: string, secret: string): Promise<string> => {
    const subtle = cryptoObj?.subtle;
    if (subtle) {
      const encoder = new TextEncoder();
      const key = await subtle.importKey(
        'raw',
        encoder.encode(secret),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['sign']
      );
      const sig = await subtle.sign('HMAC', key, encoder.encode(data));
      return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, '0')).join('');
    }

    const nodeCrypto = await import('node:crypto');
    return nodeCrypto.createHmac('sha256', secret).update(data, 'utf8').digest('hex');
  },

  constantTimeEqual: (a: string, b: string): boolean => {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  },

  validate: cryptoValidation,
};

export type CryptoModule = typeof crypto;
