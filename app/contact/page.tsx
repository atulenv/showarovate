import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, MessageSquare, Send } from "lucide-react"
import Link from "next/link"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-28 pb-20">
        {/* Hero Section */}
        <section className="px-6 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get in Touch</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions, feedback, or suggestions about Arovate? I would love to hear from you.
            </p>
          </div>
        </section>

        {/* Contact Options */}
        <section className="px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Form Card */}
              <div className="bg-card rounded-3xl p-8 border border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <MessageSquare className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Send a Message</h2>
                <p className="text-muted-foreground mb-6">
                  Fill out the form to send me a message directly. I will get back to you as soon as possible.
                </p>
                {/* Placeholder for Google Form link - user will provide this */}
                <Link
                  href="#"
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
                >
                  <Send className="h-5 w-5" />
                  Open Contact Form
                </Link>
                <p className="text-sm text-muted-foreground mt-4">
                  You will be redirected to a form where you can submit your message.
                </p>
              </div>

              {/* Direct Contact */}
              <div className="bg-card rounded-3xl p-8 border border-border">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Mail className="h-7 w-7 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Direct Contact</h2>
                <p className="text-muted-foreground mb-6">
                  Prefer to reach out directly? You can contact me through these channels.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-background rounded-xl border border-border">
                    <Mail className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="text-foreground font-medium">contact@arovate.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="mt-16">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Common Questions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Is the app free to use?</h3>
                  <p className="text-muted-foreground text-sm">
                    Yes, Arovate is completely free to download and use. There are no hidden charges or premium
                    features.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Which devices are supported?</h3>
                  <p className="text-muted-foreground text-sm">
                    Currently, Arovate is available for Android devices running Android 8.0 or higher.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-2">How accurate is the safety data?</h3>
                  <p className="text-muted-foreground text-sm">
                    The app uses available incident data to identify risk areas. While we strive for accuracy, users
                    should always exercise personal judgment.
                  </p>
                </div>
                <div className="bg-card rounded-2xl p-6 border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Can I contribute to the project?</h3>
                  <p className="text-muted-foreground text-sm">
                    Your feedback and suggestions help improve the app. Feel free to reach out with ideas or report any
                    issues you encounter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
