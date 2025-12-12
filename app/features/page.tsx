import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import {
  AlertTriangle,
  MapPin,
  Phone,
  Bell,
  Users,
  Navigation,
  ShieldCheck,
  Clock,
  Wifi,
  Battery,
  Globe,
  Lock,
} from "lucide-react"

const allFeatures = [
  {
    icon: AlertTriangle,
    title: "Red Zone Detection",
    description:
      "The app analyzes historical incident data to identify areas that may pose safety risks. When you approach or enter such areas, you'll receive an immediate alert to help you make informed decisions about your route.",
    highlight: true,
  },
  {
    icon: MapPin,
    title: "Real-Time Location Tracking",
    description:
      "Share your live location with family members or trusted contacts. They can monitor your journey in real-time, giving them peace of mind while you explore new places.",
    highlight: true,
  },
  {
    icon: Phone,
    title: "Emergency SOS",
    description:
      "In case of an emergency, a single tap on the SOS button will immediately send your current location to all your emergency contacts. No need to type messages or make calls when every second counts.",
    highlight: true,
  },
  {
    icon: Bell,
    title: "Safety Notifications",
    description:
      "Receive proactive notifications about safety conditions in your current area. The app keeps you informed about any recent incidents or ongoing situations that might affect your safety.",
    highlight: false,
  },
  {
    icon: Users,
    title: "Emergency Contacts Management",
    description:
      "Add and manage your emergency contacts within the app. You can include family members, friends, or local emergency services that should be notified during emergencies.",
    highlight: false,
  },
  {
    icon: Navigation,
    title: "Safe Route Suggestions",
    description:
      "When navigating to a destination, the app can suggest routes that avoid areas with high incident rates, helping you travel through safer paths.",
    highlight: false,
  },
  {
    icon: ShieldCheck,
    title: "Incident Reporting",
    description:
      "Contribute to community safety by reporting incidents you witness or experience. Your reports help improve the safety data for other travelers.",
    highlight: false,
  },
  {
    icon: Clock,
    title: "Scheduled Check-Ins",
    description:
      "Set up automatic check-in schedules. If you miss a scheduled check-in, your emergency contacts will be automatically notified, ensuring someone is always aware of your status.",
    highlight: false,
  },
  {
    icon: Wifi,
    title: "Offline Functionality",
    description:
      "Critical safety features work even without an internet connection. Your emergency contacts and SOS functionality remain accessible when you need them most.",
    highlight: false,
  },
  {
    icon: Battery,
    title: "Low Battery Alerts",
    description:
      "The app can notify your contacts when your phone battery is running low, so they know to expect limited communication.",
    highlight: false,
  },
  {
    icon: Globe,
    title: "Multi-Language Support",
    description:
      "Designed to be accessible to travelers from different backgrounds with support for multiple languages.",
    highlight: false,
  },
  {
    icon: Lock,
    title: "Privacy Focused",
    description:
      "Your location data is only shared with contacts you explicitly choose. We prioritize your privacy while keeping you safe.",
    highlight: false,
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <section className="px-6 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">All Features</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore all the safety features Arovate offers to help you travel with confidence and stay protected
              throughout your journey.
            </p>
          </div>
        </section>

        {/* Highlighted Features */}
        <section className="px-6 mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Core Safety Features</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {allFeatures
                .filter((f) => f.highlight)
                .map((feature, index) => (
                  <div
                    key={index}
                    className="bg-card p-8 rounded-3xl border-2 border-primary/20 hover:border-primary/40 transition-colors"
                  >
                    <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-6">
                      <feature.icon className="h-7 w-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>

        {/* All Other Features */}
        <section className="px-6 bg-card py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Additional Features</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allFeatures
                .filter((f) => !f.highlight)
                .map((feature, index) => (
                  <div
                    key={index}
                    className="bg-background p-6 rounded-2xl border border-border hover:shadow-lg transition-shadow"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                  </div>
                ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
