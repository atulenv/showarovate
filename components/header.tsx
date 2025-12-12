"use client"
import Link from "next/link"
import { Shield, Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Shield className="h-7 w-7 text-primary" />
          <span className="text-xl font-semibold text-foreground">Arovate</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            Home
          </Link>
          <Link href="/features" className="text-muted-foreground hover:text-foreground transition-colors">
            Features
          </Link>
          <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/contact" className="text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/download"
            className="hidden sm:inline-flex bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Get the App
          </Link>

          <button className="md:hidden p-2 text-foreground" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-border">
          <nav className="flex flex-col px-6 py-4 gap-4">
            <Link href="/" className="text-foreground py-2" onClick={() => setIsMenuOpen(false)}>
              Home
            </Link>
            <Link href="/features" className="text-foreground py-2" onClick={() => setIsMenuOpen(false)}>
              Features
            </Link>
            <Link href="/about" className="text-foreground py-2" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link href="/contact" className="text-foreground py-2" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            <Link
              href="/download"
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg font-medium text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Get the App
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
