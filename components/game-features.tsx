import { Card } from "@/components/ui/card"
import { Smartphone, Shield, Zap, Globe, DollarSign, TrendingUp, Users, Clock } from "lucide-react"

const features = [
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description:
      "Fully responsive design works perfectly on all devices. Play on your phone, tablet, or desktop with the same smooth experience.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Shield,
    title: "Provably Fair",
    description:
      "Transparent, verifiable fairness system ensures every game round is completely random and cannot be manipulated.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Zap,
    title: "Instant Gameplay",
    description:
      "Lightning-fast rounds mean more action and excitement. Games complete in seconds, keeping the adrenaline pumping.",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    icon: Globe,
    title: "Pakistan Optimized",
    description:
      "Designed specifically for Pakistani players with PKR support, local payment methods, and culturally relevant features.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: DollarSign,
    title: "Low Minimum Bets",
    description:
      "Start playing with as little as PKR 10, making the game accessible to players of all budgets and experience levels.",
    color: "text-emerald-500",
    bgColor: "bg-emerald-500/10",
  },
  {
    icon: TrendingUp,
    title: "High RTP 98%",
    description:
      "One of the highest Return to Player rates in the industry ensures better long-term winning potential for players.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Users,
    title: "Live Statistics",
    description:
      "Watch real-time game statistics, recent wins, and player activity to inform your betting decisions and strategy.",
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
  },
  {
    icon: Clock,
    title: "Auto Cash-Out",
    description:
      "Set your target multiplier and let the system automatically cash out for you, removing emotion from the decision.",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
]

export function GameFeatures() {
  return (
    <section id="features" className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Why Choose Chicken Road 2?
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Packed with features that make it the best crash game in Pakistan
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group border-border/50 bg-card p-6 transition-all hover:border-pink-500/30 hover:shadow-lg"
              >
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl ${feature.bgColor} transition-transform group-hover:scale-110`}
                >
                  <Icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">{feature.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
