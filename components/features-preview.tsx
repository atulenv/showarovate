import Link from "next/link"
import { AlertTriangle, MapPin, Phone, Bell, ArrowRight } from "lucide-react"

const featuresPreview = [
  {
    icon: AlertTriangle,
    title: "Red Zone Detection",
    description: "Get instant alerts when approaching areas with reported safety incidents.",
  },
  {
    icon: MapPin,
    title: "Live Location Sharing",
    description: "Share your real-time location with trusted contacts during travels.",
  },
  {
    icon: Phone,
    title: "One-Tap SOS",
    description: "Emergency button that instantly alerts contacts with your location.",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Receive timely safety alerts based on your current location.",
  },
]

export function FeaturesPreview() {
  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Key Features</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Designed to keep you informed and protected throughout your journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresPreview.map((feature, index) => (
            <div
              key={index}
              className="bg-background p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/features"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
          >
            View All Features
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
