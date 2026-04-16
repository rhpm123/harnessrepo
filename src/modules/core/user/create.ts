import { prisma } from '../db/client'
import { ConflictError, ValidationError } from '../errors'
import { hashPassword } from '../auth/password'
import type { UserInput, UserRecord } from './types'

export interface CreateResult {
  user: UserRecord
}

export async function createUser(input: UserInput): Promise<CreateResult> {
  const errors: string[] = []

  if (!input.email || !input.email.includes('@')) {
    errors.push('Valid email is required')
  }

  if (!input.password || input.password.length < 8) {
    errors.push('Password must be at least 8 characters')
  }

  if (!input.name || input.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters')
  }

  if (errors.length > 0) {
    throw new ValidationError(errors)
  }

  const existing = await prisma.user.findUnique({
    where: { email: input.email.toLowerCase() },
    select: { id: true },
  })

  if (existing) {
    throw new ConflictError('Email already registered')
  }

  const user = await prisma.user.create({
    data: {
      email: input.email.toLowerCase(),
      name: input.name.trim(),
      passwordHash: hashPassword(input.password),
      isActive: true,
    },
  })

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  }
}
