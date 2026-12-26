import { and, eq, sql } from 'drizzle-orm'
import { NextResponse } from 'next/server'
import { getDb } from '@/db/client'
import { adminUsers } from '@/db/schema'
import { authenticateAdmin, clearSessionCookie, getSessionUser } from '@/lib/auth/session'
import { hashPassword } from '@/lib/auth/password'

export const maxDuration = 60

function failure(error: string, status: number) {
  return NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } })
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return failure('Please submit the form from this site.', 403)
  }
  try {
    const session = await getSessionUser()
    if (!session) return failure('Please sign in again.', 401)
    const body = await request.json().catch(() => null)
    const { currentPassword, newPassword, confirmation } = body ?? {}
    if (typeof currentPassword !== 'string' || !currentPassword ||
        typeof newPassword !== 'string' || !newPassword.trim() ||
        Array.from(newPassword).length < 15 || Buffer.byteLength(newPassword, 'utf8') > 72) {
      return failure('Enter your current password and a new password of at least 15 characters and at most 72 bytes.', 400)
    }
    if (confirmation !== newPassword) return failure('The new passwords do not match.', 400)
    if (currentPassword === newPassword) return failure('Choose a different password.', 400)

    const account = await authenticateAdmin(session.email, currentPassword)
    if (!account || account.id !== session.id) return failure('The current password is incorrect.', 403)
    const passwordHash = await hashPassword(newPassword)
    // Only update the exact account version whose password was just verified.
    const [changed] = await getDb(AbortSignal.timeout(8000)).update(adminUsers)
      .set({
        passwordHash,
        updatedAt: sql`greatest(clock_timestamp(), ${adminUsers.updatedAt} + interval '1 millisecond')`,
      })
      .where(and(eq(adminUsers.id, session.id), eq(adminUsers.passwordHash, account.passwordHash)))
      .returning({ id: adminUsers.id })
    if (!changed) return failure('Your account changed. Please sign in again.', 409)
    await clearSessionCookie()
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return failure('Could not confirm the change. Try signing in with your new password before retrying.', 503)
  }
}
