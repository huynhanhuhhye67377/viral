import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ExternalLink } from "lucide-react"

const casinos = [
  {
    name: "1win",
    rating: 4.6,
    bonus: "Welcome Bonus 500%",
    features: ["Fast Withdrawals", "PKR Support", "24/7 Support", "Big Game Selection", "Bonus Offers"],
    logo: "/1w.jpg",
  }
]

export function CasinosList() {
  return (
    <section id="casinos" className="bg-muted/30 px-3 py-12 sm:px-4 sm:py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-3 text-balance text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            Trusted Casino with Chicken Road 2
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Play Chicken Road 2 at this verified, licensed online casino in Pakistan — we’ve already tested it, and this is the safest place to play. Join here, get your welcome bonus to start winning at the official Chicken Road 2 platform.
          </p>
        </div>

        <div className="space-y-3 sm:space-y-4">
          {casinos.map((casino, index) => (
            <Card
              key={index}
              className="border-border/50 bg-card p-4 transition-all hover:border-pink-500/30 hover:shadow-lg sm:p-6"
            >
              <div className="grid gap-4 sm:gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-3">
                  <div className="mb-3 flex items-center justify-center sm:mb-4 lg:justify-start">
                    <img
                      src={casino.logo || "/placeholder.svg"}
                      alt={casino.name}
                      className="h-12 w-auto object-contain sm:h-16"
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 lg:justify-start">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10 ring-2 ring-green-500/20 sm:h-12 sm:w-12">
                      <span className="text-base font-bold text-green-500 sm:text-lg">{casino.rating}</span>
                    </div>
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400 sm:h-4 sm:w-4" />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="text-center lg:text-left">
                    <div className="mb-1 text-xs font-medium text-muted-foreground sm:mb-2 sm:text-sm">
                      Exclusive Offer
                    </div>
                    <div className="mb-2 rounded-lg bg-pink-500/10 px-3 py-1.5 text-center text-sm font-bold text-pink-500 ring-1 ring-pink-500/20 sm:mb-3 sm:px-4 sm:py-2 sm:text-base lg:text-lg">
                      <a href="/play">{casino.bonus}</a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 lg:justify-start">
                    {casino.features.map((feature, featureIndex) => (
                      <Badge key={featureIndex} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-2">
                  <div className="flex flex-col gap-2">
                    <Button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-sm font-semibold text-white hover:from-pink-600 hover:to-rose-600 sm:text-base">
                      <a href="/play">Register</a>
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <button className="text-xs text-muted-foreground underline-offset-4 hover:underline sm:text-sm">
                      <a href="/play">Review</a>
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

<Card className="mt-8 border-border/50 bg-card p-4 sm:mt-12 sm:p-8">
  <h3 className="mb-3 text-lg font-bold text-foreground sm:mb-4 sm:text-xl">
    Why We Recommend This Casino
  </h3>

  <div className="grid gap-4 sm:gap-6 md:grid-cols-2">

    <div>
      <h4 className="mb-1 text-sm font-semibold text-foreground sm:mb-2 sm:text-base">
        Verified & Licensed
      </h4>
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        This casino is fully licensed, tested by our team, and proven safe for Pakistani players —
        the best place to play Chicken Road 2 without risks.
      </p>
    </div>

    <div>
      <h4 className="mb-1 text-sm font-semibold text-foreground sm:mb-2 sm:text-base">
        PKR Payments Supported
      </h4>
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        It supports Pakistani Rupees and convenient local payment methods including Easypaisa,
        JazzCash, and direct bank transfers.
      </p>
    </div>

    <div>
      <h4 className="mb-1 text-sm font-semibold text-foreground sm:mb-2 sm:text-base">
        Fast Withdrawals
      </h4>
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Your winnings from Chicken Road 2 are processed quickly — with withdrawal times typically from instant to 24 hours.
      </p>
    </div>

    <div>
      <h4 className="mb-1 text-sm font-semibold text-foreground sm:mb-2 sm:text-base">
        Exclusive Bonuses
      </h4>
      <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Enjoy special welcome bonuses and promotions tailored specifically for Chicken Road 2 players at this casino.
      </p>
    </div>

  </div>
</Card>
      </div>
    </section>
  )
}
