import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto'

const PASSWORD_MIN_LENGTH = 12
const SCRYPT_KEYLEN = 64

export interface PasswordValidationResult {
  valid: boolean
  errors: string[]
}

export function validatePasswordStrength(password: string): PasswordValidationResult {
  const errors: string[] = []

  if (!password || password.length < PASSWORD_MIN_LENGTH) {
    errors.push('Password must be at least 12 characters')
  }

  if (!/[a-z]/.test(password)) {
    errors.push('Password must include a lowercase letter')
  }

  if (!/[A-Z]/.test(password)) {
    errors.push('Password must include an uppercase letter')
  }

  if (!/[0-9]/.test(password)) {
    errors.push('Password must include a number')
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    errors.push('Password must include a symbol')
  }

  return { valid: errors.length === 0, errors }
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const derivedKey = scryptSync(password, salt, SCRYPT_KEYLEN).toString('hex')
  return `${salt}:${derivedKey}`
}

export function verifyPassword(password: string, passwordHash: string): boolean {
  const [salt, storedKey] = passwordHash.split(':')

  if (!salt || !storedKey) {
    return false
  }

  const derivedKey = scryptSync(password, salt, SCRYPT_KEYLEN)
  const storedBuffer = Buffer.from(storedKey, 'hex')

  if (storedBuffer.length !== derivedKey.length) {
    return false
  }

  return timingSafeEqual(storedBuffer, derivedKey)
}
