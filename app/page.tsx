import { AboutStory } from '@/components/bakery/about-story'
import { BulkAndFranchise } from '@/components/bakery/bulk-and-franchise'
import { CustomerReviews } from '@/components/bakery/customer-reviews'
import { Hero } from '@/components/bakery/hero'
import { OurPromise } from '@/components/bakery/promise'
import { ProductGrid } from '@/components/bakery/product-grid'
import { SiteFooter } from '@/components/bakery/site-footer'
import { SiteHeader } from '@/components/bakery/site-header'
import { Visit } from '@/components/bakery/visit'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <AboutStory />
        <ProductGrid />
        <OurPromise />
        <CustomerReviews />
        <BulkAndFranchise />
        <Visit />
      </main>
      <SiteFooter />
    </>
  )
}
