import { prisma } from '../../src/modules/core/db/client'

export async function resetDatabase() {
  await prisma.auditLog.deleteMany()
  await prisma.refreshToken.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()
}
