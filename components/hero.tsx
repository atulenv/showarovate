import Link from "next/link"
import { Download, ArrowRight, MapPin, Shield, Bell } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section className="pt-28 pb-16 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4" />
              Tourist Safety Application
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Travel with Confidence, Stay Safe Everywhere
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl text-pretty leading-relaxed">
              Arovate is your personal safety companion that alerts you about potentially unsafe areas, tracks incidents
              in real-time, and provides instant emergency SOS features when you need them most.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm text-foreground">
                <MapPin className="h-4 w-4 text-primary" />
                Red Zone Alerts
              </span>
              <span className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm text-foreground">
                <Bell className="h-4 w-4 text-primary" />
                Real-time Notifications
              </span>
              <span className="inline-flex items-center gap-2 bg-card border border-border px-4 py-2 rounded-full text-sm text-foreground">
                <Shield className="h-4 w-4 text-primary" />
                Emergency SOS
              </span>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
              <Link
                href="/download"
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                <Download className="h-5 w-5" />
                Download Now
              </Link>
              <Link
                href="/features"
                className="flex items-center gap-2 px-8 py-4 rounded-xl font-semibold border border-border text-foreground hover:bg-secondary transition-colors"
              >
                Explore Features
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-border">
              <Image
                src="/travel-safety-app-mockup-showing-map-with-safety-z.jpg"
                alt="Arovate app showing safety map"
                width={500}
                height={600}
                className="w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
