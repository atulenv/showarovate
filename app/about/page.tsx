import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Shield, Target, Heart, Code } from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <section className="px-6 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">About Arovate</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A project built with the vision of making travel safer for everyone through technology and real-time
              safety awareness.
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="px-6 mb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">The Story Behind Arovate</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Arovate was born from a simple observation: travelers often find themselves in unfamiliar places
                    without knowledge of local safety conditions. Whether it is a tourist exploring a new city or
                    someone visiting a different part of their own country, the lack of safety awareness can lead to
                    unfortunate situations.
                  </p>
                  <p>
                    This application aims to bridge that gap by providing real-time information about area safety based
                    on historical incident data. By alerting users when they enter potentially risky zones, Arovate
                    helps travelers make informed decisions about their routes and destinations.
                  </p>
                  <p>
                    The emergency SOS feature ensures that in critical situations, help is just one tap away, with your
                    location instantly shared with your trusted contacts.
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden border border-border shadow-xl">
                  <Image
                    src="/travelers-exploring-scenic-destination-with-mounta.jpg"
                    alt="Travelers exploring safely"
                    width={600}
                    height={500}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="px-6 py-20 bg-card">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">What Drives This Project</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Safety First</h3>
                <p className="text-muted-foreground text-sm">
                  Every feature is designed with user safety as the top priority.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Practical Solution</h3>
                <p className="text-muted-foreground text-sm">
                  Built to solve real problems that travelers face every day.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Community Driven</h3>
                <p className="text-muted-foreground text-sm">
                  Incident reporting helps improve safety data for everyone.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Code className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Built with Care</h3>
                <p className="text-muted-foreground text-sm">
                  Developed as a passion project to make a positive impact.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Project Info */}
        <section className="px-6 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-card rounded-3xl p-10 border border-border text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">This is a Project</h2>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                Arovate is developed as a project to demonstrate how technology can be used to enhance tourist safety.
                It represents an effort to create something meaningful that could potentially help travelers stay safe
                during their journeys. The app is available for download and testing.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
