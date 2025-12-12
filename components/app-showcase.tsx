import Image from "next/image"

export function AppShowcase() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">See Arovate in Action</h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A glimpse into how the app helps you navigate safely.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Screen 1 */}
          <div className="text-center">
            <div className="bg-card rounded-3xl p-4 border border-border shadow-lg mb-6">
              <Image
                src="/mobile-app-screen-showing-interactive-map-with-col.jpg"
                alt="Safety map screen"
                width={250}
                height={500}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Safety Map</h3>
            <p className="text-muted-foreground text-sm">
              View color-coded zones based on incident history in your area.
            </p>
          </div>

          {/* Screen 2 */}
          <div className="text-center">
            <div className="bg-card rounded-3xl p-4 border border-border shadow-lg mb-6">
              <Image
                src="/mobile-app-screen-showing-large-red-sos-emergency-.jpg"
                alt="SOS feature screen"
                width={250}
                height={500}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Emergency SOS</h3>
            <p className="text-muted-foreground text-sm">
              One tap to alert your emergency contacts with your location.
            </p>
          </div>

          {/* Screen 3 */}
          <div className="text-center">
            <div className="bg-card rounded-3xl p-4 border border-border shadow-lg mb-6">
              <Image
                src="/mobile-app-screen-showing-safety-alert-notificatio.jpg"
                alt="Alert notifications screen"
                width={250}
                height={500}
                className="w-full h-auto rounded-2xl"
              />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Smart Alerts</h3>
            <p className="text-muted-foreground text-sm">
              Receive notifications when entering potentially unsafe areas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
