import { MapPin, AlertTriangle, Shield, Smartphone } from "lucide-react"

const steps = [
  {
    icon: Smartphone,
    step: "01",
    title: "Download & Install",
    description: "Download the APK file and install Arovate on your Android device.",
  },
  {
    icon: MapPin,
    step: "02",
    title: "Enable Location",
    description:
      "Allow location access so the app can monitor your surroundings and provide relevant safety information.",
  },
  {
    icon: AlertTriangle,
    step: "03",
    title: "Get Safety Alerts",
    description: "Receive notifications when you enter or approach areas that have a history of safety incidents.",
  },
  {
    icon: Shield,
    step: "04",
    title: "Stay Protected",
    description: "Use the SOS feature in emergencies to instantly alert your contacts and share your location.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">How It Works</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Getting started with Arovate is simple and straightforward.
          </p>
        </div>

        <div className="relative">
          {/* Timeline line for desktop */}
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-border" />

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((item, index) => (
              <div key={index} className="relative text-center">
                {/* Step circle */}
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10 shadow-lg">
                  <item.icon className="h-7 w-7" />
                </div>
                <span className="inline-block text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                  Step {item.step}
                </span>
                <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
