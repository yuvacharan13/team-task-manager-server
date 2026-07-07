import { v4 as uuidv4 } from 'uuid';
import { env } from '../../config';
import { parseExpiresInToMs } from './jwt.util';

export function generateRefreshTokenValue(): string {
  return uuidv4();
}

export function getRefreshTokenExpiryDate(): Date {
  const ttlMs = parseExpiresInToMs(env.JWT_REFRESH_EXPIRES_IN);
  return new Date(Date.now() + ttlMs);
}

export interface RefreshTokenRecord {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  revoked: boolean;
}

export function isRefreshTokenExpired(expiresAt: Date): boolean {
  return expiresAt.getTime() <= Date.now();
}

export function isRefreshTokenValid(record: RefreshTokenRecord): boolean {
  return !record.revoked && !isRefreshTokenExpired(record.expiresAt);
}
