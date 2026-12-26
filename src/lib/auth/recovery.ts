import { createHmac, timingSafeEqual } from 'node:crypto'
import { Resend } from 'resend'
import { hasDatabase } from '@/db/client'
import type { AdminUser } from '@/db/schema'
import { readAdmin } from '@/lib/auth/session'

export function recoveryReady() {
  return Boolean(hasDatabase() && (process.env.ADMIN_SESSION_SECRET?.trim().length ?? 0) >= 32 &&
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim())
}

// A new password hash invalidates every outstanding code without storing codes.
// Five-minute buckets let Resend deduplicate sends across serverless instances.
const bucket = () => Math.floor(Date.now() / 300000)

function digest(account: AdminUser, period: number, purpose: 'code' | 'delivery') {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim()
  if (!secret || secret.length < 32) throw new Error('Recovery unavailable')
  return createHmac('sha256', secret)
    .update(JSON.stringify(['cms-recovery-v1', purpose, account.id, account.email, account.passwordHash, period]))
    .digest('hex')
}

export function validResetCode(account: AdminUser, code: string) {
  const value = code.replace(/[-\s]/g, '').toLowerCase()
  if (!/^[a-f0-9]{32}$/.test(value)) return false
  const now = bucket()
  return [now, now - 1, now - 2].some(period =>
    timingSafeEqual(Buffer.from(value), Buffer.from(digest(account, period, 'code').slice(0, 32))))
}

export async function sendResetCode(email: string) {
  try {
    const account = await readAdmin(email)
    if (!account) return
    const period = bucket()
    const code = digest(account, period, 'code').slice(0, 32).match(/.{4}/g)!.join('-')
    const resend = new Resend(process.env.RESEND_API_KEY!.trim())
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL!.trim(),
      to: account.email,
      subject: 'Your Nebuloid CMS password reset code',
      text: [
        'Enter this code on the Nebuloid CMS reset page within 10 minutes.',
        code,
        'Do not share this code. If you did not request a reset, ignore this message. Your password has not changed.',
      ].join('\n\n'),
    }, { idempotencyKey: 'cms-reset/' + digest(account, period, 'delivery') })
    if (error) console.error('CMS recovery delivery failed', error.name)
  } catch {
    console.error('CMS recovery failed during account lookup or delivery')
  }
}
