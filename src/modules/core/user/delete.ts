import { prisma } from '../db/client'
import { getUser } from './get'

export interface DeleteUserParams {
  userId: string
}

export interface DeleteResult {
  userId: string
  deletedAt: Date
}

export async function deleteUser(params: DeleteUserParams): Promise<DeleteResult> {
  await getUser({ userId: params.userId })

  await prisma.session.deleteMany({
    where: { userId: params.userId },
  })

  await prisma.user.update({
    where: { id: params.userId },
    data: { isActive: false },
  })

  return {
    userId: params.userId,
    deletedAt: new Date(),
  }
}
