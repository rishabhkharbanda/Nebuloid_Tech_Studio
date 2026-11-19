import Script from 'next/script'

/** Site GA4 measurement ID. Overridable via env. */
export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || 'G-BYJ6D14KLM'

/** Google Ads conversion ID. Overridable via env. */
export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || 'AW-18308378295'

/** Meta Pixel ID. Overridable via env. */
export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || '1583262146501649'

/** Google Tag Manager container. Overridable via env. */
export const GTM_ID =
  process.env.NEXT_PUBLIC_GTM_ID?.trim() || 'GTM-T9NF3BKQ'

/** Inline base code for <head> — matches Meta Events Manager install instructions. */
export function getMetaPixelHeadScript() {
  if (!META_PIXEL_ID) return ''
  return `!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
fbq('track', 'PageView');`
}

/** Meta Pixel base code + noscript for placement inside <head>. */
export function MetaPixelHead() {
  if (!META_PIXEL_ID) return null
  const script = getMetaPixelHeadScript()

  return (
    <>
      <script
        id="meta-pixel-base"
        dangerouslySetInnerHTML={{ __html: script }}
      />
      <noscript
        dangerouslySetInnerHTML={{
          __html: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1" alt="" />`,
        }}
      />
    </>
  )
}

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim()
const LINKEDIN_PARTNER_ID = process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID?.trim()

function googleTagIds() {
  return [GA_MEASUREMENT_ID, GOOGLE_ADS_ID].filter(Boolean)
}

function getGoogleTagInlineScript(ids: string[]) {
  const configs = ids
    .map((id) =>
      id.startsWith('G-')
        ? `gtag('config', '${id}', { send_page_view: true });`
        : `gtag('config', '${id}');`,
    )
    .join('\n')

  return `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${configs}`
}

/**
 * Official Google tag snippet in <head> as real script tags.
 * next/script and @next/third-parties queue via self.__next_s, which Tag Assistant cannot detect.
 * When GTM is installed in <body>, skip gtag.js here so tags are not double-fired.
 */
/* eslint-disable @next/next/next-script-for-ga -- Google requires a real gtag.js <script src> in <head> */
export function GoogleTagHead() {
  if (GTM_ID) return null

  const ids = googleTagIds()
  if (ids.length === 0) return null

  const primaryId = ids[0]

  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${primaryId}`} />
      <script
        id="google-tag"
        dangerouslySetInnerHTML={{ __html: getGoogleTagInlineScript(ids) }}
      />
    </>
  )
}
/* eslint-enable @next/next/next-script-for-ga */

/** Extra marketing pixels (Meta Pixel lives in <head> via MetaPixelHead). */
export function AnalyticsTags() {
  return (
    <>
      {CLARITY_ID ? (
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      ) : null}

      {LINKEDIN_PARTNER_ID ? (
        <Script id="linkedin-insight" strategy="lazyOnload">
          {`_linkedin_partner_id="${LINKEDIN_PARTNER_ID}";window._linkedin_data_partner_ids=window._linkedin_data_partner_ids||[];
window._linkedin_data_partner_ids.push(_linkedin_partner_id);
(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];
var b=document.createElement("script");b.type="text/javascript";b.async=true;
b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b,s);})(window.lintrk);`}
        </Script>
      ) : null}
    </>
  )
}

/** GTM bootstrap + noscript — place at the start of <body>. */
export function GtmBody() {
  if (!GTM_ID) return null
  return (
    <>
      {/* Google Tag Manager */}
      <Script
        id="gtm-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
      (function(w,d,s,l,i){
        w[l]=w[l]||[];
        w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
        var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
        j.async=true;
        j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
        f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','${GTM_ID}');
    `,
        }}
      />
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
        />
      </noscript>
      {/* End Google Tag Manager */}
    </>
  )
}
