import { NextResponse } from 'next/server'
import { authenticateAdmin, clearSessionCookie, getSessionUser, replacePassword } from '@/lib/auth/session'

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
    if (!await replacePassword(account, newPassword)) return failure('Your account changed. Please sign in again.', 409)
    await clearSessionCookie()
    return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
  } catch {
    return failure('Could not confirm the change. Try signing in with your new password before retrying.', 503)
  }
}
