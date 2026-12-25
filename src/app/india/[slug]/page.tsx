import { marketPages } from '@/lib/market-pages'
import { MarketDetail, marketMetadata } from '@/components/site/market-detail'

type Props = { params: Promise<{ slug: string }> }
const market = 'india'
export const dynamicParams = false

export function generateStaticParams() {
  return marketPages.filter(page => page.market === market).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  return marketMetadata(market, (await params).slug)
}

export default async function Page({ params }: Props) {
  return <MarketDetail market={market} slug={(await params).slug} />
}
