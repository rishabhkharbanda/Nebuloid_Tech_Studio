import { after, NextResponse } from 'next/server'
import { readAdmin, replacePassword, clearSessionCookie } from '@/lib/auth/session'
import { verifyPassword } from '@/lib/auth/password'
import { recoveryReady, sendResetCode, validResetCode } from '@/lib/auth/recovery'

export const maxDuration = 45
const headers = { 'Cache-Control': 'no-store' }
function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status, headers })
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin ||
      request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
    return fail('Use the password reset page.', 403)
  }
  if (!recoveryReady()) return fail('Password recovery is unavailable. Contact the site owner.', 503)
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 255 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Enter your account email.')
  if (body.action === 'request') {
    // Do not reveal whether the address is registered through response timing.
    after(() => sendResetCode(email))
    return NextResponse.json({ ok: true }, { status: 202, headers })
  }

  const { code, newPassword, confirmation } = body
  if (body.action !== 'reset' || typeof code !== 'string' || code.length > 64 ||
      !/^[a-f0-9]{32}$/i.test(code.replace(/[-\s]/g, ''))) return fail('Invalid or expired code.')
  if (typeof newPassword !== 'string' || !newPassword.trim() ||
      Array.from(newPassword).length < 10 || Buffer.byteLength(newPassword, 'utf8') > 72) {
    return fail('Use at least 10 characters and at most 72 bytes.')
  }
  if (confirmation !== newPassword) return fail('The passwords do not match.')
  try {
    const account = await readAdmin(email)
    if (!account || !validResetCode(account, code)) return fail('Invalid or expired code.')
    if (await verifyPassword(newPassword, account.passwordHash)) return fail('Choose a different password.')
    if (!await replacePassword(account, newPassword)) return fail('Invalid or expired code.')
    await clearSessionCookie()
    return NextResponse.json({ ok: true }, { headers })
  } catch {
    return fail('Could not confirm the reset. Try signing in before requesting a new code.', 503)
  }
}
