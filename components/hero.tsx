import { Button } from "@/components/ui/button"
import { Trophy, TrendingUp, Users } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 px-3 py-12 sm:px-4 sm:py-16 md:py-24 lg:py-32">
      <div className="absolute inset-0 bg-[url('/baner2.webp')] opacity-5"></div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-2 self-start rounded-full bg-pink-500/10 px-3 py-1.5 text-xs font-medium text-pink-400 ring-1 ring-pink-500/20 sm:mb-6 sm:px-4 sm:py-2 sm:text-sm">
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4" />
              <span>98% RTP - High Win Rate</span>
            </div>

            <h1 className="mb-4 text-balance text-3xl font-bold text-white sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
              Chicken Road 2 - The Ultimate Crash Game
            </h1>

            <p className="mb-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:mb-8 sm:text-lg md:text-xl">
              Experience the thrill of Pakistan's most popular crash game! Cross the road with your chicken, multiply
              your winnings up to 1000x, and cash out before it's too late. Join thousands of players winning big every
              day.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button
                size="lg"
                className="w-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 text-base font-semibold text-white hover:from-pink-600 hover:to-rose-600 sm:w-auto sm:px-8 sm:text-lg"
              >
                <a href="/play">Play Chicken Road 2</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full border-pink-500/30 bg-transparent px-6 text-base font-semibold text-white hover:bg-pink-500/10 hover:text-white sm:w-auto sm:px-8 sm:text-lg"
              >
                <a href="/play">Try Demo</a>
              </Button>
            </div>
          </div>

          {/* Right Content - Game Preview */}
          <div className="flex items-center justify-center">
            <div className="relative w-full">
              <div className="absolute inset-0 animate-pulse rounded-3xl bg-gradient-to-br from-pink-500/20 to-amber-500/20 blur-3xl"></div>
              <div className="relative rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-4 ring-1 ring-white/10 sm:rounded-3xl sm:p-8">
                <img
                  src="/baner2.webp"
                  alt="Chicken Road 2 Game Preview"
                  className="h-auto w-full rounded-xl sm:rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
