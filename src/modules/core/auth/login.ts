import { randomUUID } from 'node:crypto'
import { prisma } from '../db/client'
import { TooManyRequestsError, UnauthorizedError } from '../errors'
import { buildSessionExpiry } from './policy'
import { assertLoginAllowed, clearLoginFailures, recordLoginFailure } from './rate-limit'
import { validatePasswordStrength, verifyPassword } from './password'
import { writeAuditEvent } from './audit'

export interface LoginCredentials {
  email: string
  password: string
}

export interface LoginResult {
  userId: string
  sessionToken: string
  expiresAt: Date
  user: {
    id: string
    email: string
    name: string
  }
}

export function validateCredentials(email: string, password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!email || !email.includes('@')) {
    errors.push('Valid email is required')
  }

  const passwordValidation = validatePasswordStrength(password)
  errors.push(...passwordValidation.errors)

  return { valid: errors.length === 0, errors }
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const normalizedEmail = email.trim().toLowerCase()

  try {
    assertLoginAllowed(normalizedEmail)
  } catch {
    await writeAuditEvent({
      action: 'auth.login.blocked',
      entityType: 'User',
      metadata: { email: normalizedEmail },
      ipAddress: '127.0.0.1',
    })
    throw new TooManyRequestsError('Too many failed login attempts. Please try again later.')
  }

  const user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  })

  if (!user || !verifyPassword(password, user.passwordHash) || !user.isActive) {
    recordLoginFailure(normalizedEmail)
    await writeAuditEvent({
      action: 'auth.login.failed',
      userId: user?.id,
      entityType: 'User',
      entityId: user?.id,
      metadata: { email: normalizedEmail },
      ipAddress: '127.0.0.1',
    })
    throw new UnauthorizedError('Invalid credentials')
  }

  clearLoginFailures(normalizedEmail)

  const sessionToken = randomUUID()
  const expiresAt = buildSessionExpiry()

  await prisma.session.create({
    data: {
      userId: user.id,
      token: sessionToken,
      expiresAt,
      ipAddress: '127.0.0.1',
      userAgent: 'Harness-Engineering/1.0',
    },
  })

  await writeAuditEvent({
    action: 'auth.login.succeeded',
    userId: user.id,
    entityType: 'Session',
    entityId: sessionToken,
    metadata: { email: normalizedEmail },
    ipAddress: '127.0.0.1',
  })

  return {
    userId: user.id,
    sessionToken,
    expiresAt,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  }
}
