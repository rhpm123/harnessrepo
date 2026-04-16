import { randomUUID } from 'node:crypto'
import { prisma } from '../db/client'
import { ConflictError } from '../errors'
import { hashPassword, validateCredentials } from './login'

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

export { hashPassword, validateCredentials }

export async function checkEmailExists(email: string): Promise<boolean> {
  const existingUser = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    select: { id: true },
  })

  return Boolean(existingUser)
}

export async function register(email: string, password: string, name: string): Promise<RegisterResult> {
  if (await checkEmailExists(email)) {
    throw new ConflictError('Email already registered')
  }

  const user = await prisma.user.create({
    data: {
      email: email.toLowerCase(),
      name,
      passwordHash: hashPassword(password),
      isActive: true,
    },
  })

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
    isNewUser: true,
  }
}
