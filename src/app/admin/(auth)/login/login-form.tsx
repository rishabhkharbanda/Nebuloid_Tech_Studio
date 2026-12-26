'use client'

import Link from 'next/link'
import { FormEvent, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'

export default function AdminLoginPage() {
  const submitting = useRef(false)
  const searchParams = useSearchParams()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return
    submitting.current = true
    const fields = new FormData(event.currentTarget)
    setLoading(true)
    setError('')
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 30000)
    let navigating = false
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: fields.get('email'), password: fields.get('password') }),
      })
      const data = await response.json().catch(() => null)
      if (!response.ok || data?.ok !== true) {
        setError(data?.error || 'Sign-in is unavailable. Please try again shortly.')
        return
      }
      // A fresh document request reads the session cookie without cached router state.
      const next = searchParams.get('next') || '/admin'
      const destination = /^\/admin(?:\/[a-zA-Z0-9_-]+)*\/?$/.test(next) && !next.startsWith('/admin/login')
        ? next : '/admin'
      window.location.replace(destination)
      navigating = true
    } catch {
      setError(controller.signal.aborted
        ? 'Sign-in timed out. Please try again.'
        : 'Could not reach the sign-in service. Check your connection and try again.')
    } finally {
      window.clearTimeout(timeout)
      if (!navigating) {
        submitting.current = false
        setLoading(false)
      }
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form
        method="post"
        action="/api/auth/login"
        onSubmit={onSubmit}
        className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b45309]">
          Nebuloid CMS
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Admin Login</h1>
        <p className="mt-2 text-sm text-[#6b7280]">
          Sign in with your admin email and password.
        </p>

        <label className="mt-8 block text-sm font-medium">
          Email
          <input
            type="email"
            required
            autoComplete="username"
            name="email"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5 outline-none ring-[#d4af37] focus:ring-2"
          />
        </label>

        <label className="mt-4 block text-sm font-medium">
          Password
          <input
            type="password"
            required
            autoComplete="current-password"
            name="password"
            className="mt-2 w-full rounded-xl border border-black/10 px-3 py-2.5 outline-none ring-[#d4af37] focus:ring-2"
          />
        </label>

        {error ? <p role="alert" className="mt-4 break-words text-sm text-red-600">{error}</p> : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-[#111827] px-4 py-3 text-sm font-medium text-white transition hover:bg-black disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
        <Link href="/admin/login/reset" className="mt-4 block py-2 text-center text-sm font-medium text-[#92400e] underline underline-offset-4">
          Forgot password?
        </Link>
      </form>
    </div>
  )
}

