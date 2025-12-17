import { AuthOptions } from 'next-auth'
import CredentialsProvider from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        // Hardcoded admin credentials for simplicity
        const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@sokyu.blog'
        const ADMIN_PASSWORD = 'admin123'

        if (credentials.email !== ADMIN_EMAIL) {
          console.log('Email mismatch:', credentials.email, '!=', ADMIN_EMAIL)
          return null
        }

        if (credentials.password !== ADMIN_PASSWORD) {
          console.log('Password mismatch')
          return null
        }

        return {
          id: '1',
          email: ADMIN_EMAIL,
          name: 'Admin',
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60, // 24 hours
  },
  pages: {
    signIn: '/admin/login',
    error: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
}

// Helper to hash password - run this in node to generate hash
// node -e "console.log(require('bcryptjs').hashSync('your-password', 10))"
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

