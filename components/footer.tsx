import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

const footerLinks = {
  "Quick Links": ["Game Overview", "How to Play", "Calculator", "Casinos"],
  Resources: ["FAQ", "Terms & Conditions", "Privacy Policy", "Responsible Gaming"],
  Support: ["Help Center", "Contact Us", "Live Chat", "Report Issue"],
}

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30 px-4 py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
<div className="mb-4 flex items-center gap-2">
  <img 
    src="/logo2.webp" 
    alt="Chicken Road 2 Logo"
    className="h-6 w-auto"
  />
</div>
            <p className="mb-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
              The ultimate crash game experience designed for Pakistani players. Play responsibly and enjoy the thrill
              of the road!
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-pink-500 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-pink-500 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-pink-500 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-muted-foreground transition-colors hover:bg-pink-500 hover:text-white"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{title}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-pink-500">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border/40 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-center text-sm text-muted-foreground md:text-left">
              © {new Date().getFullYear()} ViralCommunication. All rights reserved. Play responsibly. 18+
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-pink-500">
                Terms
              </a>
              <a href="#" className="hover:text-pink-500">
                Privacy
              </a>
              <a href="#" className="hover:text-pink-500">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
