import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { Footer } from '@/components/site/footer'
import { Navbar } from '@/components/site/navbar'
import { SiteFloatingActions } from '@/components/site/site-floating-actions'
import { cn } from '@/lib/utils'

type PageShellProps = {
  children: React.ReactNode
  breadcrumbTitle?: string
  withTopPadding?: boolean
  /** Keep charcoal/cream dark palette even when site day theme is on. */
  forceDark?: boolean
}

export function PageShell({
  children,
  breadcrumbTitle,
  withTopPadding = true,
  forceDark = false,
}: PageShellProps) {
  return (
    <div
      className={cn(
        'relative overflow-clip bg-[#090909] text-[#F1E9DB]',
        forceDark && 'theme-preserve-dark',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#F1E9DB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#090909]"
      >
        Skip to main content
      </a>
      <div className="grain-overlay" aria-hidden />
      <Navbar />
      <main id="main-content" className={withTopPadding ? 'pt-20 md:pt-24' : 'pt-16 md:pt-20'}>
        <Breadcrumbs title={breadcrumbTitle} />
        {children}
      </main>
      <Footer />
      <SiteFloatingActions />
    </div>
  )
}
