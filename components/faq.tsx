import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card } from "@/components/ui/card"

const faqs = [
  {
    question: "What is Chicken Road 2?",
    answer:
      "Chicken Road 2 is an innovative crash game developed by InOut Games that combines arcade-style gameplay with multiplier mechanics. Players guide a chicken across the road while their bet multiplier increases, deciding when to cash out before the chicken gets caught. With a 98% RTP and multipliers up to 1000x, it offers thrilling gameplay with excellent winning potential.",
  },
  {
    question: "How does Chicken Road 2 work?",
    answer:
      "The game is simple: place your bet, watch the chicken move across the road, and cash out before it gets caught. Each successful step increases your multiplier. You can set auto cash-out at your desired multiplier or manually cash out at any time. The key is timing - cash out too early and you miss bigger wins, too late and you lose everything.",
  },
  {
    question: "What is the RTP of Chicken Road 2?",
    answer:
      "Chicken Road 2 has a Return to Player (RTP) rate of 98%, which is exceptionally high for crash games. This means that over time, the game returns 98% of all wagered money back to players in winnings. The high RTP makes it one of the fairest crash games available in the Pakistani market.",
  },
  {
    question: "What are the minimum and maximum bets?",
    answer:
      "The minimum bet in Chicken Road 2 is PKR 10, making it accessible to all players. The maximum bet is PKR 10,000 per round. With the maximum multiplier of 1000x, the potential maximum win is PKR 10,000,000 from a single round.",
  },
  {
    question: "Can I play Chicken Road 2 on mobile?",
    answer:
      "Yes! Chicken Road 2 is fully optimized for mobile devices. You can play on smartphones and tablets using any modern web browser. The game interface adapts perfectly to smaller screens while maintaining all functionality, including quick cash-out buttons and live statistics.",
  },
  {
    question: "Is Chicken Road 2 provably fair?",
    answer:
      "Absolutely. Chicken Road 2 uses a provably fair system that ensures complete transparency and randomness. Each game round uses cryptographic hashing to generate results that cannot be predicted or manipulated. Players can verify the fairness of any round using the provided hash and seed information.",
  },
  {
    question: "What payment methods can I use in Pakistan?",
    answer:
      "Pakistani players can use various payment methods including Easypaisa, JazzCash, bank transfers, and cryptocurrency options depending on the casino. All listed casinos on this page support PKR deposits and withdrawals, making transactions convenient and familiar for local players.",
  },
  {
    question: "How do I cash out my winnings?",
    answer:
      'Simply click the "Cash Out" button during gameplay when you want to secure your winnings at the current multiplier. You can also set an auto cash-out target before the round starts, and the system will automatically cash out when that multiplier is reached. Winnings are instantly credited to your casino account balance.',
  },
  {
    question: "What strategies work best for Chicken Road 2?",
    answer:
      "Popular strategies include: (1) Conservative play - cashing out at low multipliers (1.5x-2.5x) for consistent small wins, (2) Balanced approach - targeting medium multipliers (3x-7x) with moderate risk, (3) Martingale - doubling bets after losses to recover, and (4) Setting strict auto cash-out limits to avoid emotional decisions. Always manage your bankroll responsibly.",
  },
  {
    question: "Are there any bonuses for Chicken Road 2?",
    answer:
      "Yes! Many casinos offer welcome bonuses, deposit bonuses, and free spins that can be used on Chicken Road 2. Check our recommended casinos section for exclusive bonus offers. Common promotions include 350%+ welcome bonuses, cashback on losses, and loyalty rewards for regular players.",
  },
  {
    question: "How fast are withdrawals?",
    answer:
      "Withdrawal speed depends on your chosen casino and payment method. E-wallets like Easypaisa and JazzCash typically process within 24 hours. Bank transfers may take 1-3 business days. Cryptocurrency withdrawals are usually the fastest, often processed within minutes to a few hours.",
  },
  {
    question: "Is online gaming legal in Pakistan?",
    answer:
      "Online gaming regulations in Pakistan are complex. While some forms of online betting are restricted, many Pakistani players use international licensed casinos without issues. We recommend playing only at properly licensed and regulated offshore casinos that accept Pakistani players. Always check local laws and gamble responsibly.",
  },
]

export function FAQ() {
  return (
    <section id="faq" className="bg-background px-4 py-16 md:py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Everything you need to know about Chicken Road 2
          </p>
        </div>

        <Card className="border-border/50 bg-card p-6 md:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-pink-500">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        {/* Additional Resources */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card className="border-border/50 bg-card p-6">
            <h3 className="mb-3 text-lg font-bold text-foreground">Need More Help?</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Can't find the answer you're looking for? Contact our support team or visit the help center.
            </p>
            <button className="text-sm font-medium text-pink-500 hover:underline"><a href="/play">Contact Support →</a></button>
          </Card>
          <Card className="border-border/50 bg-card p-6">
            <h3 className="mb-3 text-lg font-bold text-foreground">Responsible Gaming</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              Remember to play responsibly. Set limits, know when to stop, and never bet more than you can afford to
              lose.
            </p>
            <button className="text-sm font-medium text-pink-500 hover:underline"><a href="/play">Learn More →</a></button>
          </Card>
        </div>
      </div>
    </section>
  )
}
