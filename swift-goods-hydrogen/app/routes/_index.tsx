import type { LoaderFunctionArgs, MetaFunction } from '@shopify/remix-oxygen'
import { json } from '@shopify/remix-oxygen'
import { useLoaderData } from '@remix-run/react'
import { lazy, Suspense } from 'react'
import AnnouncementBar from '@/components/ui/AnnouncementBar'
import Navigation from '@/components/ui/Navigation'
import HeroSection from '@/components/sections/HeroSection'
import HolidayArrivals from '@/components/sections/HolidayArrivals'
import FeaturedProducts from '@/components/sections/FeaturedProducts'
import Footer from '@/components/ui/Footer'
import { getProducts, getCollections } from '@/lib/shopify.server'
import type { LookbookCollection } from '@/components/sections/Lookbook'

const CollectionGrid = lazy(() => import('@/components/sections/CollectionGrid'))
const WomensSection  = lazy(() => import('@/components/sections/WomensSection'))
const Lookbook       = lazy(() => import('@/components/sections/Lookbook'))
const SocialProof    = lazy(() => import('@/components/sections/SocialProof'))
const FinalCTA       = lazy(() => import('@/components/sections/FinalCTA'))

interface SectionProduct {
  id: string
  title: string
  handle: string
  price: string
  compareAtPrice?: string
  image: string
  images?: string[]
  category?: string
  isNew?: boolean
  isFeatured?: boolean
}

function adaptProduct(p: any): SectionProduct {
  const firstVariant = p.variants.nodes[0]
  const compareAt = firstVariant?.compareAtPrice?.amount ?? undefined
  const isNew      = p.tags.some((t: string) => ['new-arrival', 'new'].includes(t))
  const isFeatured = p.tags.some((t: string) => ['featured', 'bestseller', 'limited'].includes(t))
  return {
    id:             p.id,
    title:          p.title,
    handle:         p.handle,
    price:          p.priceRange.minVariantPrice.amount,
    compareAtPrice: compareAt,
    image:          p.featuredImage?.url ?? '',
    images:         p.images.nodes.map((img: any) => img.url),
    category:       p.productType || undefined,
    isNew,
    isFeatured,
  }
}

export const meta: MetaFunction = () => [
  { title: 'Swift Goods | Holiday Collection — Shop Now' },
  { name: 'description', content: 'Gift the standard. The Holiday Collection from Swift Goods — ultra-premium luxury streetwear. New arrivals available now.' },
  { property: 'og:title', content: 'Swift Goods | Holiday Collection' },
  { property: 'og:description', content: 'Gift the standard. The Holiday Collection from Swift Goods.' },
  { property: 'og:image', content: '/brand/sg-fall-collection.png' },
]

const EXCLUDED_TYPES = new Set(['sweatpants', 'sweatshirt', 'sweatshirts', 'crewneck', 'crewnecks'])

function isExcluded(p: any): boolean {
  const type = (p.productType ?? '').toLowerCase()
  const handle = (p.handle ?? '').toLowerCase()
  return (
    EXCLUDED_TYPES.has(type) ||
    handle.includes('sweatpant') ||
    handle.includes('sweatshirt') ||
    type.includes('sweatpant') ||
    type.includes('sweatshirt')
  )
}

function isVestOrJacket(p: any): boolean {
  const type   = (p.productType ?? '').toLowerCase()
  const handle = (p.handle ?? '').toLowerCase()
  const title  = (p.title ?? '').toLowerCase()
  return (
    type.includes('vest') || type.includes('jacket') ||
    handle.includes('vest') || handle.includes('jacket') ||
    title.includes('vest') || title.includes('jacket')
  )
}

export async function loader({ context }: LoaderFunctionArgs) {
  const { storefront } = context
  const [allProducts, womensRaw, shopifyCollections] = await Promise.all([
    getProducts(storefront, 250, { sortKey: 'CREATED_AT', reverse: true }),
    getProducts(storefront, 20, { query: 'tag:women OR tag:womens OR tag:women\'s', sortKey: 'CREATED_AT', reverse: true }),
    getCollections(storefront, 50),
  ])

  const adaptedProducts = allProducts
    .filter((p: any) => p.availableForSale && !isExcluded(p))
    .map(adaptProduct)
    .filter((p: SectionProduct) => parseFloat(p.price) > 0)

  // Pull vests & jackets for the holiday arrivals spotlight — pin to top of main grid too
  const vestsJackets = allProducts
    .filter((p: any) => p.availableForSale && isVestOrJacket(p))
    .map(adaptProduct)
    .filter((p: SectionProduct) => parseFloat(p.price) > 0)

  // Pin vests/jackets first in the featured grid so they always appear
  const vjHandles = new Set(vestsJackets.map((p: SectionProduct) => p.handle))
  const restAdapted = adaptedProducts.filter((p: SectionProduct) => !vjHandles.has(p.handle))
  const prioritized = [...vestsJackets, ...restAdapted]
  const featured = prioritized.slice(0, 8)

  const womensProducts = womensRaw
    .filter((p: any) => p.availableForSale)
    .map(adaptProduct)
    .filter((p: SectionProduct) => parseFloat(p.price) > 0)
    .slice(0, 4)

  const EXCLUDED_COLLECTION_HANDLES = new Set([
    'sweatpants', 'sweatshirts', 'sweatshirt', 'sweat-pants', 'sweat-shirts',
    'crewnecks', 'crewneck',
  ])

  const lookbookCollections: LookbookCollection[] = shopifyCollections
    .filter((c: any) => {
      const h = c.handle.toLowerCase()
      return (
        c.image?.url &&
        !EXCLUDED_COLLECTION_HANDLES.has(h) &&
        !h.includes('sweatpant') &&
        !h.includes('sweatshirt')
      )
    })
    .slice(0, 6)
    .map((c: any) => ({
      handle: c.handle,
      title: c.title,
      image: c.image?.url ?? null,
    }))

  return json({ adaptedProducts, featured, vestsJackets, womensProducts, lookbookCollections })
}

export default function Index() {
  const { adaptedProducts, featured, vestsJackets, womensProducts, lookbookCollections } = useLoaderData<typeof loader>()

  return (
    <main style={{ background: '#F8F6F1' }} className="min-h-screen overflow-x-hidden">
      <AnnouncementBar />
      <Navigation />
      <HeroSection />
      <HolidayArrivals products={vestsJackets as SectionProduct[]} />

      <Suspense fallback={null}>
        <FeaturedProducts products={featured as SectionProduct[]} />
        <CollectionGrid products={adaptedProducts as SectionProduct[]} />
        <WomensSection products={womensProducts as SectionProduct[]} />
        <Lookbook collections={lookbookCollections as LookbookCollection[]} />
        <SocialProof />
        <FinalCTA />
      </Suspense>

      <Footer />
    </main>
  )
}
