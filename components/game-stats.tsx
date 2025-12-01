import { Card } from "@/components/ui/card"

const stats = [
  { value: "1000x", label: "Maximum Multiplier", color: "text-amber-400" },
  { value: "98%", label: "Return to Player", color: "text-green-400" },
  { value: "350% + 410 FS", label: "Welcome Bonus", color: "text-pink-400" },
  { value: "PKR 10,000", label: "Minimum Deposit", color: "text-blue-400" },
]

export function GameStats() {
  return (
    <section className="bg-background px-3 py-8 sm:px-4 sm:py-12 md:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="border-border/50 bg-card p-4 text-center transition-all hover:border-pink-500/30 hover:shadow-lg sm:p-6"
            >
              <div className={`mb-1 text-2xl font-bold sm:mb-2 sm:text-3xl ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-muted-foreground sm:text-sm">{stat.label}</div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
