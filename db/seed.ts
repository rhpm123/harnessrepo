/**
 * Database seed script
 * Populates initial test data
 */

import { PrismaClient } from '../prisma'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Clean existing data
  await prisma.auditLog.deleteMany()
  await prisma.refreshToken.deleteMany()
  await prisma.session.deleteMany()
  await prisma.user.deleteMany()

  // Create sample users (with weak passwords for testing only!)
  const users = await Promise.all([
    prisma.user.create({
      data: {
        email: 'admin@example.com',
        name: 'Admin User',
        passwordHash: 'admin123456', // WEAK PASSWORD - DO NOT USE IN PRODUCTION
        isActive: true,
      },
    }),
    prisma.user.create({
      data: {
        email: 'user@example.com',
        name: 'Test User',
        passwordHash: 'user123456',
        isActive: true,
      },
    }),
  ] as any)

  console.log(`✅ Created ${users.length} users`)

  // Create sample sessions
  const sessions = await prisma.session.createMany({
    data: [
      {
        userId: users[0].id,
        token: 'test-session-1',
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        ipAddress: '127.0.0.1',
        userAgent: 'TestAgent/1.0',
      },
    ],
  })

  console.log(`✅ Created ${sessions.count} sessions`)

  console.log('✅ Seeding complete!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
