import { Card } from "@/components/ui/card"
import { Coins, Play, TrendingUp, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Coins,
    title: "Place Your Bet",
    description:
      "Choose your stake amount from PKR 10 to PKR 10,000. You can place multiple bets simultaneously for different strategies.",
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
  },
  {
    icon: Play,
    title: "Watch the Chicken Move",
    description:
      "The chicken begins crossing the road, avoiding hazards. Each successful step increases your multiplier incrementally.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: TrendingUp,
    title: "Multiplier Increases",
    description:
      "Your potential winnings grow with each step. The multiplier can reach up to 1000x your initial bet amount.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: CheckCircle,
    title: "Cash Out Before Crash",
    description:
      "Click the cash-out button before the chicken gets caught! Timing is everything - cash out too early and miss profits, too late and lose everything.",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
]

export function HowToPlay() {
  return (
    <section id="how-to-play" className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            How to Play Chicken Road 2
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Master the game in four simple steps and start winning today
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <Card
                key={index}
                className="relative border-border/50 bg-card p-6 transition-all hover:border-pink-500/30 hover:shadow-lg"
              >
                <div className="mb-4 flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${step.bgColor}`}>
                    <Icon className={`h-6 w-6 ${step.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-muted-foreground/30">{index + 1}</div>
                </div>
                <h3 className="mb-3 text-xl font-bold text-foreground">{step.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{step.description}</p>
              </Card>
            )
          })}
        </div>

        {/* Additional Tips */}
        <Card className="mt-12 border-border/50 bg-card p-8">
          <h3 className="mb-6 text-2xl font-bold text-foreground">Pro Tips for Winning</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Start Small</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Begin with smaller bets to understand the game mechanics and develop your strategy before increasing
                stakes.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Set Auto Cash-Out</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Use the auto cash-out feature to automatically collect winnings at your target multiplier, removing
                emotional decisions.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Manage Your Bankroll</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Never bet more than 5% of your total bankroll on a single round. This ensures longevity and reduces
                risk.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Watch Patterns</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                While each round is independent, observing recent game history can help inform your betting strategy.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Use Demo Mode</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Practice with free demo credits before playing with real money to perfect your timing and strategy.
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-semibold text-foreground">Know When to Stop</h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Set win and loss limits before starting. Stick to them to maintain responsible gaming habits.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
