import Link from "next/link"
import { Download, ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="bg-primary rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary-foreground/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-primary-foreground/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Travel Safer?</h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Download Arovate today and have peace of mind knowing you have a safety companion by your side.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/download"
                className="flex items-center gap-2 bg-background text-foreground px-8 py-4 rounded-xl font-semibold hover:bg-background/90 transition-colors"
              >
                <Download className="h-5 w-5" />
                Download APK
              </Link>
              <Link
                href="/features"
                className="flex items-center gap-2 text-primary-foreground font-semibold hover:gap-3 transition-all"
              >
                Learn More
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
