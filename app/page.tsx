import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { GameOverview } from "@/components/game-overview"
import { HowToPlay } from "@/components/how-to-play"
import { WinningsCalculator } from "@/components/winnings-calculator"
import { GameFeatures } from "@/components/game-features"
import { CasinosList } from "@/components/casinos-list"
import { GameStats } from "@/components/game-stats"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"
import { AuthorInfo } from "@/components/author"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <GameOverview />
        <HowToPlay />
        <WinningsCalculator />
        <GameFeatures />
        <CasinosList />
        <AuthorInfo/>
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
