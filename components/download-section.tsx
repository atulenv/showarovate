import { Download, Smartphone } from "lucide-react"

export function DownloadSection() {
  return (
    <section id="download" className="py-20 px-6 bg-card">
      <div className="max-w-4xl mx-auto text-center">
        <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <Smartphone className="h-10 w-10 text-primary" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Download Arovate</h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
          Get the app on your Android device and start traveling with added peace of mind.
        </p>
        <div className="mt-10">
          <a
            href="https://github.com/atulenv/showarovate/releases/download/v1/arovate.apk"
            download
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-semibold hover:opacity-90 transition-opacity text-lg"
          >
            <Download className="h-6 w-6" />
            Download APK File
          </a>
          <p className="mt-4 text-sm text-muted-foreground">Android 8.0 or higher required</p>
        </div>
      </div>
    </section>
  )
}
