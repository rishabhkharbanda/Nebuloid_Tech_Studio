'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'

const fields = [
  ['currentPassword', 'Current password'],
  ['newPassword', 'New password'],
  ['confirmation', 'Confirm new password'],
] as const

export default function ChangePasswordPage() {
  const busy = useRef(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [signIn, setSignIn] = useState(false)
  const [done, setDone] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const password = String(data.get('newPassword') ?? '')
    if (password !== data.get('confirmation')) return setError('The new passwords do not match.')
    if (password === data.get('currentPassword')) return setError('Choose a different password.')
    if (!password.trim() || Array.from(password).length < 15 || new TextEncoder().encode(password).length > 72) {
      return setError('Use at least 15 characters and no more than 72 bytes.')
    }
    busy.current = true
    setPending(true)
    setError('')
    try {
      const response = await fetch('/api/admin/change-password', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data)),
      })
      const result = await response.json()
      if (!response.ok || !result?.ok) {
        if ([401, 409].includes(response.status)) {
          form.reset()
          setSignIn(true)
        }
        setError(result?.error || 'Please sign in again.')
        return
      }
      form.reset()
      setDone(true)
    } catch {
      setError('Could not confirm the change. Try signing in with your new password before retrying.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  return (
    <section className="max-w-xl rounded-2xl border border-black/10 bg-white p-5 shadow-sm sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#b45309]">My account</p>
      <h2 className="mt-2 text-2xl font-semibold">Change Password</h2>
      {done || signIn ? (
        <div role="status" className="mt-4 space-y-5">
          <p>{done ? 'Password changed. You’ve been signed out on all devices.' : error}</p>
          <a className="inline-block rounded-xl bg-[#111827] px-5 py-3 text-sm font-medium text-white" href="/admin/login">Sign in again</a>
        </div>
      ) : (
        <form method="post" action="/api/admin/change-password" onSubmit={submit} className="mt-5 space-y-5">
          <p className="text-sm text-gray-600">Changing your password signs you out on all devices.</p>
          {fields.map(([name, label]) => (
            <label key={name} className="block text-sm font-medium">
              {label}
              <input type="password" name={name} required readOnly={pending}
                autoComplete={name === 'currentPassword' ? 'current-password' : 'new-password'}
                aria-describedby={name === 'newPassword' ? 'password-help' : undefined}
                className="mt-2 block w-full rounded-xl border border-black/20 px-3 py-3 text-base focus:outline-2 focus:outline-[#b45309]" />
              {name === 'newPassword' && (
                <span id="password-help" className="mt-2 block text-xs font-normal leading-5 text-gray-600">
                  Use at least 15 characters. The limit is 72 bytes. Accented letters and emoji can use more than one byte.
                </span>
              )}
            </label>
          ))}
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" disabled={pending} className="rounded-xl bg-[#111827] px-5 py-3 text-sm font-medium text-white disabled:opacity-60">
              {pending ? 'Saving…' : 'Change password'}
            </button>
            {!pending && <Link href="/admin" className="text-sm underline">Cancel</Link>}
          </div>
        </form>
      )}
    </section>
  )
}
