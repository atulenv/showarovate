import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturesPreview } from "@/components/features-preview"
import { AppShowcase } from "@/components/app-showcase"
import { HowItWorks } from "@/components/how-it-works"
import { DownloadSection } from "@/components/download-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturesPreview />
        <AppShowcase />
        <HowItWorks />
        <DownloadSection />
      </main>
      <Footer />
    </div>
  )
}
