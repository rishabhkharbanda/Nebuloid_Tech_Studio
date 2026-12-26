import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { and, eq, sql } from 'drizzle-orm'
import { getDb, hasDatabase } from '@/db/client'
import { adminUsers, type AdminUser } from '@/db/schema'
import { hashPassword, verifyPassword } from '@/lib/auth/password'

export type SessionUser = {
  id: string
  email: string
  name: string
  role: 'admin' | 'editor'
}

const COOKIE_NAME = 'nebuloid_admin_session'
const SESSION_TTL = '7d'

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim()
  if (!secret || secret.length < 32) {
    throw new Error('ADMIN_SESSION_SECRET must be at least 32 characters')
  }
  return new TextEncoder().encode(secret)
}

export async function createSessionToken(user: SessionUser, updatedAt: Date) {
  return new SignJWT({
    accountVersion: updatedAt.getTime(),
    email: user.email,
    name: user.name,
    role: user.role,
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(SESSION_TTL)
    .sign(getSecret())
}

export async function setSessionCookie(token: string) {
  const jar = await cookies()
  jar.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function clearSessionCookie() {
  const jar = await cookies()
  jar.delete(COOKIE_NAME)
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const jar = await cookies()
  const token = jar.get(COOKIE_NAME)?.value
  if (!token) return null
  let claims
  try {
    const { payload } = await jwtVerify(token, getSecret(), { algorithms: ['HS256'] })
    claims = payload
  } catch {
    return null
  }
  if (!claims.sub || typeof claims.email !== 'string') return null

  // Read the current account on protected requests. Let database failures surface
  // separately from an invalid session so a brief outage doesn't trigger a login loop.
  const account = await readAdmin(claims.email)
  if (!account || account.id !== claims.sub) return null
  const version = account.updatedAt.getTime()
  if (claims.accountVersion === undefined) {
    // Cookies issued before versioning remain valid only until the next account edit.
    if (!claims.iat || claims.iat * 1000 < version) return null
  } else if (claims.accountVersion !== version) {
    return null
  }
  return toSessionUser(account)
}

export async function requireSessionUser(roles?: Array<'admin' | 'editor'>) {
  const user = await getSessionUser()
  if (!user) {
    throw new Error('UNAUTHORIZED')
  }
  if (roles && !roles.includes(user.role)) {
    throw new Error('FORBIDDEN')
  }
  return user
}

// Only retry the read, never the credential check or session issuance.
function transientRead(error: unknown): boolean {
  let current = error
  for (let depth = 0; depth < 6 && current instanceof Error; depth++) {
    const cause: Error & { code?: unknown; sourceError?: unknown } = current
    if (['TimeoutError', 'AbortError'].includes(cause.name)) return true
    if (typeof cause.code === 'string' &&
        /^(08000|08001|08003|08006|57P01|57P02|57P03|ECONNRESET|ETIMEDOUT|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT|UND_ERR_SOCKET)$/.test(cause.code)) return true
    if (/^(fetch failed|Error connecting to database:|Server error \(HTTP status (502|503|504)\))/.test(cause.message)) return true
    current = cause.sourceError ?? cause.cause
  }
  return false
}

export async function readAdmin(email: string) {
  for (let attempt = 0; ; attempt++) {
    try {
      const db = getDb(AbortSignal.timeout(8000))
      const [user] = await db.select().from(adminUsers).where(eq(adminUsers.email, email)).limit(1)
      return user
    } catch (error) {
      if (attempt > 0 || !transientRead(error)) throw error
      console.warn('CMS sign-in: retrying transient database read')
      await new Promise(resolve => setTimeout(resolve, 350))
    }
  }
}

export async function authenticateAdmin(
  email: string,
  password: string,
): Promise<AdminUser | null> {
  if (!hasDatabase()) return null
  const user = await readAdmin(email.trim().toLowerCase())
  if (!user) return null
  const ok = await verifyPassword(password, user.passwordHash)
  if (!ok) return null
  return user
}

export function toSessionUser(user: AdminUser): SessionUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role === 'admin' ? 'admin' : 'editor',
  }
}

export async function replacePassword(account: AdminUser, newPassword: string) {
  const passwordHash = await hashPassword(newPassword)
  // Only update the exact account version whose password was just verified.
  const [changed] = await getDb(AbortSignal.timeout(8000)).update(adminUsers)
    .set({
      passwordHash,
      updatedAt: sql`greatest(clock_timestamp(), ${adminUsers.updatedAt} + interval '1 millisecond')`,
    })
    .where(and(eq(adminUsers.id, account.id), eq(adminUsers.passwordHash, account.passwordHash)))
    .returning({ id: adminUsers.id })
  return Boolean(changed)
}
