import { FloatingChatbot } from '@/components/site/floating-chatbot'
import { WhatsAppFloatingButton } from '@/components/site/whatsapp-floating-button'
import { getSiteSettings } from '@/lib/cms/site-settings'

export async function SiteFloatingActions() {
  const settings = await getSiteSettings()
  return (
    // On phones, align both shortcuts just before the three 44px header controls.
    <div className="fixed right-[9.75rem] top-2.5 z-[80] flex gap-1 min-[360px]:right-[11.25rem] min-[360px]:gap-2 sm:contents">
      <WhatsAppFloatingButton settings={settings} />
      <FloatingChatbot />
    </div>
  )
}
