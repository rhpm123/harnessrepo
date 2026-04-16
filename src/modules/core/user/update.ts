import { prisma } from '../db/client'
import { ConflictError, ValidationError } from '../errors'
import { hashPassword } from '../auth/password'
import { getUser } from './get'
import type { UserRecord } from './types'

export interface UpdateUserParams {
  userId: string
  partialData: Partial<{ name: string; email: string; password: string }>
}

export interface UpdateResult {
  user: UserRecord
}

export async function updateUser(params: UpdateUserParams): Promise<UpdateResult> {
  await getUser({ userId: params.userId })

  const data: {
    name?: string
    email?: string
    passwordHash?: string
  } = {}

  if (params.partialData.name !== undefined) {
    if (params.partialData.name.trim().length < 2) {
      throw new ValidationError(['Name must be at least 2 characters'])
    }
    data.name = params.partialData.name.trim()
  }

  if (params.partialData.email !== undefined) {
    if (!params.partialData.email.includes('@')) {
      throw new ValidationError(['Valid email is required'])
    }

    const normalizedEmail = params.partialData.email.toLowerCase()
    const existing = await prisma.user.findUnique({
      where: { email: normalizedEmail },
      select: { id: true },
    })

    if (existing && existing.id !== params.userId) {
      throw new ConflictError('Email already registered')
    }

    data.email = normalizedEmail
  }

  if (params.partialData.password !== undefined) {
    if (params.partialData.password.length < 8) {
      throw new ValidationError(['Password must be at least 8 characters'])
    }
    data.passwordHash = hashPassword(params.partialData.password)
  }

  const user = await prisma.user.update({
    where: { id: params.userId },
    data,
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
