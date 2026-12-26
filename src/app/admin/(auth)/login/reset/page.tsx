import Link from 'next/link'
import { recoveryReady } from '@/lib/auth/recovery'
import ResetForm from './reset-form'

export const dynamic = 'force-dynamic'

export default function ResetPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b45309]">Nebuloid CMS</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Reset password</h1>
        {recoveryReady() ? <ResetForm /> : (
          <p role="alert" className="mt-4 text-sm">Password recovery is unavailable. Contact the site owner to enable email delivery.</p>
        )}
        <Link href="/admin/login" className="mt-5 block py-2 text-center text-sm font-medium text-[#92400e] underline underline-offset-4">
          Back to sign in
        </Link>
      </section>
    </div>
  )
}
