import { NextResponse } from 'next/server'
import {
  authenticateAdmin,
  createSessionToken,
  setSessionCookie,
  toSessionUser,
} from '@/lib/auth/session'
import { hasDatabase } from '@/db/client'

export const maxDuration = 30

function unavailable(stage: string) {
  const reference = crypto.randomUUID()
  console.error('CMS sign-in unavailable', { stage, reference })
  return NextResponse.json(
    { error: `Sign-in is temporarily unavailable. Please try again shortly. Reference: ${reference}` },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const password = typeof body?.password === 'string' ? body.password : ''
  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 })
  }
  if (!hasDatabase()) return unavailable('database configuration')
  if ((process.env.ADMIN_SESSION_SECRET?.trim().length ?? 0) < 32) {
    return unavailable('session configuration')
  }

  let stage = 'account lookup or password verification'
  try {
    const user = await authenticateAdmin(email, password)
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 })
    }
    stage = 'session creation'
    const sessionUser = toSessionUser(user)
    const token = await createSessionToken(sessionUser, user.updatedAt)
    await setSessionCookie(token)
    return NextResponse.json({ ok: true, user: sessionUser }, {
      headers: { 'Cache-Control': 'no-store' },
    })
  } catch {
    return unavailable(stage)
  }
}

