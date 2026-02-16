import HeroSection from "@/components/velora/hero-section"
import CategoriesSection from "@/components/velora/categories-section"
import ProductGrid from "@/components/velora/product-grid"
import DesignerSpotlight from "@/components/velora/designer-spotlight"
import MarqueeBanner from "@/components/velora/marquee-banner"
import EditorialSection from "@/components/velora/editorial-section"
import NewsletterSection from "@/components/velora/newsletter-section"
import PromiseBar from "@/components/velora/promise-bar"
import Footer from "@/components/velora/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <CategoriesSection />
      <MarqueeBanner />
      <ProductGrid />
      <DesignerSpotlight />
      <EditorialSection />
      <PromiseBar />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
