import { prisma } from '../db/client'
import { NotFoundError } from '../errors'
import { writeAuditEvent } from './audit'

export interface LogoutResult {
  sessionId: string
  invalidatedAt: Date
}

export async function invalidateSession(sessionToken: string): Promise<LogoutResult> {
  const existing = await prisma.session.findUnique({
    where: { token: sessionToken },
    select: { id: true, userId: true },
  })

  if (!existing) {
    throw new NotFoundError('Session not found')
  }

  await prisma.session.delete({
    where: { token: sessionToken },
  })

  await writeAuditEvent({
    action: 'auth.logout.succeeded',
    userId: existing.userId,
    entityType: 'Session',
    entityId: sessionToken,
    ipAddress: '127.0.0.1',
  })

  return {
    sessionId: sessionToken,
    invalidatedAt: new Date(),
  }
}
