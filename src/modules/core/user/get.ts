import { prisma } from '../db/client'
import { NotFoundError } from '../errors'
import type { UserRecord } from './types'

export interface GetUserParams {
  userId: string
}

export interface GetUserResult {
  user: UserRecord
}

function mapUser(user: {
  id: string
  email: string
  name: string
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}): UserRecord {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    isActive: user.isActive,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}

export async function getUser(params: GetUserParams): Promise<GetUserResult> {
  const user = await prisma.user.findUnique({
    where: { id: params.userId },
  })

  if (!user) {
    throw new NotFoundError('User not found')
  }

  return { user: mapUser(user) }
}

export async function getUserByEmail(email: string): Promise<GetUserResult> {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
  })

  if (!user) {
    throw new NotFoundError('User not found')
  }

  return { user: mapUser(user) }
}
