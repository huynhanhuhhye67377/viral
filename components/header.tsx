// "use client"

// import { useState } from "react"
// import { Menu, X } from "lucide-react"
// import { Button } from "@/components/ui/button"

// const navigation = [
//   { name: "Game Overview", href: "#overview" },
//   { name: "How to Play", href: "#how-to-play" },
//   { name: "Calculator", href: "#calculator" },
//   { name: "Features", href: "#features" },
//   { name: "Casinos", href: "#casinos" },
//   { name: "FAQ", href: "#faq" },
// ]

// export function Header() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

//   return (
//     <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-4 md:px-6 lg:px-8">
//         <div className="flex items-center gap-1.5 sm:gap-2">
//   <img 
//     src="/logo2.webp" 
//     alt="Chicken Road 2 Logo"
//     className="h-8 w-auto sm:h-10"
//   />
// </div>

//         {/* Desktop Navigation */}
//         <div className="hidden items-center gap-6 lg:flex">
//           {navigation.map((item) => (
//             <a
//               key={item.name}
//               href={item.href}
//               className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
//             >
//               {item.name}
//             </a>
//           ))}
//         </div>

//         <div className="flex items-center gap-2 sm:gap-3">
//           <Button className="hidden bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white hover:from-pink-600 hover:to-rose-600 sm:px-6 md:inline-flex">
//             Play Now
//           </Button>
//           <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
//             {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
//           </Button>
//         </div>
//       </nav>

//       {/* Mobile Navigation */}
//       {mobileMenuOpen && (
//         <div className="border-t border-border bg-background lg:hidden">
//           <div className="space-y-1 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
//             {navigation.map((item) => (
//               <a
//                 key={item.name}
//                 href={item.href}
//                 className="block rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
//                 onClick={() => setMobileMenuOpen(false)}
//               >
//                 {item.name}
//               </a>
//             ))}
//             <Button className="mt-2 w-full bg-gradient-to-r from-pink-500 to-rose-500 font-semibold text-white hover:from-pink-600 hover:to-rose-600">
//               Play Now
//             </Button>
//           </div>
//         </div>
//       )}
//     </header>
//   )
// }


"use client"

import { useState } from "react"
import { Menu, X, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

const navigation = [
  { name: "Game Overview", href: "#overview" },
  { name: "How to Play", href: "#how-to-play" },
  { name: "Calculator", href: "#calculator" },
  { name: "Features", href: "#features" },
  { name: "Casinos", href: "#casinos" },
  { name: "Author", href: "#author" },
  { name: "FAQ", href: "#faq" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-4 sm:py-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <img 
            src="/logo2.webp" 
            alt="Chicken Road 2 Logo"
            className="h-8 w-auto sm:h-10"
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Bonus Button */}
          <Button
            asChild
            className="hidden bg-gradient-to-r from-emerald-500 to-green-500 px-3 sm:px-4 py-2 text-sm font-semibold text-white hover:from-emerald-600 hover:to-green-600 md:inline-flex"
          >
            <a href="/play" className="flex items-center gap-1.5">
              <Gift className="h-4 w-4" />
              <span>Bonus</span>
            </a>
          </Button>

          {/* Play Now Button */}
          <Button
            asChild
            className="hidden bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-2 text-sm font-semibold text-white hover:from-pink-600 hover:to-rose-600 sm:px-6 md:inline-flex"
          >
            <a href="/play">Play Now</a>
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="space-y-1 px-3 pb-3 pt-2 sm:px-4 sm:pb-4">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block rounded-md px-3 py-2 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            
            {/* Mobile Bonus Button */}
            <Button
              asChild
              className="mt-2 w-full bg-gradient-to-r from-emerald-500 to-green-500 font-semibold text-white hover:from-emerald-600 hover:to-green-600"
            >
              <a href="/play" className="flex items-center justify-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <Gift className="h-4 w-4" />
                <span>Bonus</span>
              </a>
            </Button>

            {/* Mobile Play Now Button */}
            <Button
              asChild
              className="mt-2 w-full bg-gradient-to-r from-pink-500 to-rose-500 font-semibold text-white hover:from-pink-600 hover:to-rose-600"
            >
              <a href="/play" onClick={() => setMobileMenuOpen(false)}>
                Play Now
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}