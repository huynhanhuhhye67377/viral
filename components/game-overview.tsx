import { Card } from "@/components/ui/card"

export function GameOverview() {
  return (
    <section id="overview" className="bg-muted/30 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            What is Chicken Road 2?
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            The ultimate crash game experience designed specifically for Pakistani players
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Overview Text */}
          <div className="space-y-6">
            <Card className="border-border/50 bg-card p-6">
              <h3 className="mb-4 text-xl font-bold text-foreground">Game Overview</h3>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  Chicken Road 2 is a fast-paced crash game that has captured the attention of online players across
                  Pakistan. Developed by InOut Games, this innovative crash mini-game is designed for real-money
                  cashouts with exciting multiplier mechanics.
                </p>
                <p className="leading-relaxed">
                  The rules are straightforward: choose your stake, move the chicken step by step through various
                  hazards, and withdraw your winnings before anything catches up to it. Players must decide whether to
                  cash out early for guaranteed profits or push for higher multipliers.
                </p>
                <p className="leading-relaxed">
                  With a 98% RTP (Return to Player) rate and multipliers reaching up to 1000x, Chicken Road 2 offers one
                  of the best risk-reward ratios in the crash game category. The game combines arcade-style movement
                  with a step-based multiplier system that keeps every round engaging and unpredictable.
                </p>
              </div>
            </Card>

            <Card className="border-border/50 bg-card p-6">
              <h3 className="mb-4 text-xl font-bold text-foreground">Why Players Love It</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    ✓
                  </span>
                  <span className="leading-relaxed">Fast-paced gameplay with rounds completing in seconds</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    ✓
                  </span>
                  <span className="leading-relaxed">Transparent and provably fair mechanics</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    ✓
                  </span>
                  <span className="leading-relaxed">Mobile-optimized for gaming on the go</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-500/10 text-green-500">
                    ✓
                  </span>
                  <span className="leading-relaxed">Available in PKR with local payment methods</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Game Details Table */}
          <div>
            <Card className="border-border/50 bg-card p-6">
              <h3 className="mb-6 text-xl font-bold text-foreground">Game Details</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <tbody className="divide-y divide-border/50">
                    <tr>
                      <td className="py-4 font-medium text-foreground">Developer</td>
                      <td className="py-4 text-right text-muted-foreground">InOut Games</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Game Type</td>
                      <td className="py-4 text-right text-muted-foreground">Crash / Arcade Hybrid</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">RTP</td>
                      <td className="py-4 text-right text-green-500 font-semibold">98%</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Volatility</td>
                      <td className="py-4 text-right text-muted-foreground">Medium-High</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Max Multiplier</td>
                      <td className="py-4 text-right text-amber-500 font-semibold">1000x</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Min Bet</td>
                      <td className="py-4 text-right text-muted-foreground">PKR 10</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Max Bet</td>
                      <td className="py-4 text-right text-muted-foreground">PKR 10,000</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Max Win</td>
                      <td className="py-4 text-right text-amber-500 font-semibold">PKR 10,000,000</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Mobile Compatible</td>
                      <td className="py-4 text-right text-green-500">Yes ✓</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Auto Cash-Out</td>
                      <td className="py-4 text-right text-green-500">Yes ✓</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Provably Fair</td>
                      <td className="py-4 text-right text-green-500">Yes ✓</td>
                    </tr>
                    <tr>
                      <td className="py-4 font-medium text-foreground">Release Date</td>
                      <td className="py-4 text-right text-muted-foreground">2024</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
