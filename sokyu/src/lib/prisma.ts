import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

// For Turso support, uncomment and configure when deploying:
// import { PrismaLibSql } from '@prisma/adapter-libsql'
// import { createClient } from '@libsql/client'
// 
// const libsql = createClient({ url: process.env.DATABASE_URL! })
// const adapter = new PrismaLibSql(libsql)
// export const prisma = new PrismaClient({ adapter })

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
