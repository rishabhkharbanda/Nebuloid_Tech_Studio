'use client'

import { useRef, useState, type FormEvent } from 'react'

const input = 'mt-2 block w-full rounded-xl border border-black/20 px-3 py-3 text-base focus:outline-2 focus:outline-[#b45309]'

export default function ResetForm() {
  const busy = useRef(false)
  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    if (step === 'reset' && data.get('newPassword') !== data.get('confirmation')) {
      return setError('The passwords do not match.')
    }
    busy.current = true
    setPending(true)
    setError('')
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(data), action: step }),
      })
      const result = await response.json()
      if (!response.ok || !result?.ok) {
        setError(result?.error || 'Please try again shortly.')
        return
      }
      if (step === 'request') setStep('reset')
      else {
        form.reset()
        setStep('done')
      }
    } catch {
      setError('Could not confirm the request. Check your connection and try again.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  if (step === 'done') return <p role="status" className="mt-5">Password reset. Sign in again with your new password on each device.</p>
  return (
    <form method="post" action="/api/auth/forgot-password" onSubmit={submit} className="mt-5 space-y-5 text-sm">
      <p role="status" className="text-gray-600">
        {step === 'request' ? 'Enter your CMS email to request a one-time code.' :
          'If this email is registered, check your inbox and spam folder. Paste the code within 10 minutes. Resetting signs you out on all devices.'}
      </p>
      <label className="block font-medium">Email
        <input type="email" name="email" required autoComplete="username" readOnly={pending || step === 'reset'} className={input} />
      </label>
      {step === 'reset' && <>
        <label className="block font-medium">Email code
          <input name="code" required autoComplete="one-time-code" spellCheck={false} autoCapitalize="none" maxLength={64} className={input} />
        </label>
        <label className="block font-medium">New password
          <input name="newPassword" required type="password" autoComplete="new-password" aria-describedby="policy" className={input} />
        </label>
        <p id="policy" className="text-xs text-gray-600">Use at least 10 characters and at most 72 bytes. Emoji and accented letters can use several bytes.</p>
        <label className="block font-medium">Confirm new password
          <input name="confirmation" required type="password" autoComplete="new-password" className={input} />
        </label>
      </>}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <button disabled={pending} type="submit" className="w-full rounded-xl bg-[#111827] px-4 py-3 font-medium text-white disabled:opacity-60">
        {pending ? 'Please wait…' : step === 'request' ? 'Send reset code' : 'Reset password'}
      </button>
      {step === 'reset' && <button type="button" disabled={pending} className="underline underline-offset-4"
        onClick={() => { setError(''); setStep('request') }}>Change email or request another code after 5 minutes</button>}
    </form>
  )
}
