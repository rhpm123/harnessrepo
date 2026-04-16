import { createHash, randomUUID } from 'node:crypto'
import { prisma } from '../db/client'
import { UnauthorizedError } from '../errors'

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

  if (!password || password.length < 8) {
    errors.push('Password must be at least 8 characters')
  }

  return { valid: errors.length === 0, errors }
}

export function hashPassword(password: string): string {
  return createHash('sha256').update(password).digest('hex')
}

export async function login(email: string, password: string): Promise<LoginResult> {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })

  if (!user) {
    throw new UnauthorizedError('Invalid credentials')
  }

  const passwordHash = hashPassword(password)
  if (user.passwordHash !== passwordHash || !user.isActive) {
    throw new UnauthorizedError('Invalid credentials')
  }

  const sessionToken = randomUUID()
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000)

  await prisma.session.create({
    data: {
      userId: user.id,
      token: sessionToken,
      expiresAt,
      ipAddress: '127.0.0.1',
      userAgent: 'Harness-Engineering/1.0',
    },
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
