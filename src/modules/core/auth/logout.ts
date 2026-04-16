import { prisma } from '../db/client'
import { NotFoundError } from '../errors'

export interface LogoutResult {
  sessionId: string
  invalidatedAt: Date
}

export async function invalidateSession(sessionToken: string): Promise<LogoutResult> {
  const existing = await prisma.session.findUnique({
    where: { token: sessionToken },
    select: { id: true },
  })

  if (!existing) {
    throw new NotFoundError('Session not found')
  }

  await prisma.session.delete({
    where: { token: sessionToken },
  })

  return {
    sessionId: sessionToken,
    invalidatedAt: new Date(),
  }
}
