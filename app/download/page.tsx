import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Download, Smartphone, CheckCircle, AlertCircle } from "lucide-react"
import Image from "next/image"

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <section className="px-6 mb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Download Arovate</h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Get the app on your Android device and start traveling with added safety awareness.
                </p>

                <a
                  href="/arovate.apk"
                  download
                  className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-semibold hover:opacity-90 transition-opacity text-lg mb-6"
                >
                  <Download className="h-6 w-6" />
                  Download APK File
                </a>

                <div className="flex items-center gap-2 text-muted-foreground">
                  <Smartphone className="h-5 w-5" />
                  <span>Android 8.0 or higher required</span>
                </div>
              </div>

              <div className="relative">
                <div className="bg-card rounded-3xl p-6 border border-border">
                  <Image
                    src="/android-smartphone-showing-safety-app-home-screen-.jpg"
                    alt="Arovate app on smartphone"
                    width={300}
                    height={500}
                    className="w-full max-w-[300px] mx-auto h-auto rounded-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Installation Guide */}
        <section className="px-6 py-16 bg-card">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">How to Install</h2>
            <div className="space-y-6">
              <div className="flex gap-4 items-start bg-background p-6 rounded-2xl border border-border">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shrink-0 font-bold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Download the APK</h3>
                  <p className="text-muted-foreground">
                    Click the download button above to get the APK file on your device.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-background p-6 rounded-2xl border border-border">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shrink-0 font-bold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Enable Unknown Sources</h3>
                  <p className="text-muted-foreground">
                    Go to Settings → Security → Enable "Install from Unknown Sources" or allow installation when
                    prompted.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-background p-6 rounded-2xl border border-border">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shrink-0 font-bold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Install the App</h3>
                  <p className="text-muted-foreground">
                    Open the downloaded APK file and tap "Install" to complete the installation.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-background p-6 rounded-2xl border border-border">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-xl flex items-center justify-center shrink-0 font-bold">
                  4
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Grant Permissions</h3>
                  <p className="text-muted-foreground">
                    Open Arovate and allow location permissions for the safety features to work properly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Requirements</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                  <h3 className="font-semibold text-foreground">What You Need</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Android 8.0 (Oreo) or higher
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    GPS/Location services
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    Internet connection for alerts
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                    At least 50MB free storage
                  </li>
                </ul>
              </div>

              <div className="bg-card rounded-2xl p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <AlertCircle className="h-6 w-6 text-destructive" />
                  <h3 className="font-semibold text-foreground">Important Notes</h3>
                </div>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-2" />
                    This is a project application, not available on Play Store
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-2" />
                    Location permission is required for safety features
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-destructive rounded-full mt-2" />
                    Battery optimization may affect background tracking
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
