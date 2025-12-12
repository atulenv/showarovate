import { AlertTriangle, MapPin, Phone, Bell, Users, Navigation, ShieldCheck, Clock } from "lucide-react"

const features = [
  {
    icon: AlertTriangle,
    title: "Red Zone Alerts",
    description:
      "Get notified when you're entering an area with a history of safety incidents. The app analyzes past data to help you make informed decisions.",
  },
  {
    icon: MapPin,
    title: "Real-Time Location Tracking",
    description:
      "Share your live location with trusted contacts so they always know where you are during your travels.",
  },
  {
    icon: Phone,
    title: "Emergency SOS",
    description:
      "One-tap SOS button that immediately alerts your emergency contacts and shares your location when you're in danger.",
  },
  {
    icon: Bell,
    title: "Safety Notifications",
    description:
      "Receive timely alerts about safety conditions in your current area or destinations you're planning to visit.",
  },
  {
    icon: Users,
    title: "Emergency Contacts",
    description: "Store and manage your emergency contacts within the app for quick access during urgent situations.",
  },
  {
    icon: Navigation,
    title: "Safe Route Suggestions",
    description: "Get recommendations for safer routes based on incident data and real-time safety conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Incident Reporting",
    description: "Report safety incidents to help other travelers stay informed and contribute to community safety.",
  },
  {
    icon: Clock,
    title: "Check-In Feature",
    description:
      "Set scheduled check-ins with your contacts. If you miss a check-in, they'll be automatically notified.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Arovate Offers</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A comprehensive set of features designed to help tourists stay safe and informed during their travels.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-background p-6 rounded-2xl border border-border hover:border-primary/30 transition-colors"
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
  )
}
