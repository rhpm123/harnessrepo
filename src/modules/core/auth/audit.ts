import type { Prisma } from '@prisma/client'
import { prisma } from '../db/client'

interface AuditEventInput {
  action: string
  userId?: string
  entityType?: string
  entityId?: string
  metadata?: Prisma.InputJsonValue
  ipAddress?: string
}

export async function writeAuditEvent(input: AuditEventInput) {
  await prisma.auditLog.create({
    data: {
      action: input.action,
      userId: input.userId,
      entityType: input.entityType,
      entityId: input.entityId,
      metadata: input.metadata,
      ipAddress: input.ipAddress,
    },
  })
}
