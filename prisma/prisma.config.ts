/**
 * Prisma configuration file
 * For Prisma v7+
 */

import { PrismaSqlite } from 'prisma/adapter-libsql'
import { defineConfig } from 'prisma/load-config'
import { PrismaD1, PrismaAccelerate, PrismaMysql, PrismaPostgresql, PrismaSqlite, PrismaSqliteFile } from '@prisma/adapter-libsql'

export default defineConfig({
  adapter: 'sqlite-adapter',
  datasourceUrls: {
    dev: 'file:./dev.db',
    production: 'file:./prod.db',
  },
  clientUrl: 'file:./dev.db',
})
