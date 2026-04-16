import { prisma } from '../../src/modules/core/db/client'
import { resetLoginRateLimitState } from '../../src/modules/core/auth/rate-limit'

export async function resetDatabase() {
  resetLoginRateLimitState()
  await prisma.auditLog.deleteMany()
  await prisma.refreshToken.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()
}
