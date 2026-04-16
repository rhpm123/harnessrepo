import { randomUUID } from 'node:crypto'
import { prisma } from '../db/client'
import { ConflictError } from '../errors'
import { buildSessionExpiry } from './policy'
import { hashPassword, validatePasswordStrength } from './password'
import { writeAuditEvent } from './audit'

export interface RegisterInput {
  email: string
  password: string
  name: string
}

export interface RegisterResult {
  userId: string
  sessionToken: string
  expiresAt: Date
  user: {
    id: string
    email: string
    name: string
  }
  isNewUser: true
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

export async function checkEmailExists(email: string): Promise<boolean> {
  const existingUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    select: { id: true },
  })

  return Boolean(existingUser)
}

export async function register(email: string, password: string, name: string): Promise<RegisterResult> {
  const normalizedEmail = email.trim().toLowerCase()

  if (await checkEmailExists(normalizedEmail)) {
    throw new ConflictError('Email already registered')
  }

  const user = await prisma.user.create({
    data: {
      email: normalizedEmail,
      name: name.trim(),
      passwordHash: hashPassword(password),
      isActive: true,
    },
  })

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
    action: 'auth.register.succeeded',
    userId: user.id,
    entityType: 'User',
    entityId: user.id,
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
    isNewUser: true,
  }
}
