"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WinningsCalculator() {
  const [betAmount, setBetAmount] = useState(100)
  const [multiplier, setMultiplier] = useState(2.0)
  const [potentialWin, setPotentialWin] = useState(0)
  const [profit, setProfit] = useState(0)

  useEffect(() => {
    const win = betAmount * multiplier
    setPotentialWin(win)
    setProfit(win - betAmount)
  }, [betAmount, multiplier])

  return (
    <section id="calculator" className="bg-muted/30 px-3 py-12 sm:px-4 sm:py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center sm:mb-12">
          <h2 className="mb-3 text-balance text-2xl font-bold text-foreground sm:mb-4 sm:text-3xl md:text-4xl lg:text-5xl">
            ViralCommunications Calculator for Chicken Road 2
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We have created a Chicken Road 2 calculator especially for our readers. Calculate your potential winnings based on bet amount and multiplier.
          </p>
        </div> 

        <Card className="border-border/50 bg-card p-4 sm:p-8 md:p-12">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-3 sm:space-y-4">
                <Label htmlFor="bet-amount" className="text-sm font-semibold text-foreground sm:text-base">
                  Bet Amount (PKR)
                </Label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Input
                    id="bet-amount"
                    type="number"
                    min="10"
                    max="10000"
                    value={betAmount}
                    onChange={(e) => setBetAmount(Number(e.target.value))}
                    className="text-base sm:text-lg"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setBetAmount(Math.max(10, betAmount - 50))}
                      className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm font-medium hover:bg-secondary/80 sm:flex-none"
                    >
                      -50
                    </button>
                    <button
                      onClick={() => setBetAmount(Math.min(10000, betAmount + 50))}
                      className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm font-medium hover:bg-secondary/80 sm:flex-none"
                    >
                      +50
                    </button>
                  </div>
                </div>
                <Slider
                  value={[betAmount]}
                  onValueChange={(value) => setBetAmount(value[0])}
                  min={10}
                  max={10000}
                  step={10}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground sm:text-sm">
                  <span>Min: PKR 10</span>
                  <span>Max: PKR 10,000</span>
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <Label htmlFor="multiplier" className="text-sm font-semibold text-foreground sm:text-base">
                  Cash-Out Multiplier
                </Label>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <Input
                    id="multiplier"
                    type="number"
                    min="1.01"
                    max="1000"
                    step="0.01"
                    value={multiplier}
                    onChange={(e) => setMultiplier(Number(e.target.value))}
                    className="text-base sm:text-lg"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setMultiplier(Math.max(1.01, Number((multiplier - 0.5).toFixed(2))))}
                      className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm font-medium hover:bg-secondary/80 sm:flex-none"
                    >
                      -0.5x
                    </button>
                    <button
                      onClick={() => setMultiplier(Math.min(1000, Number((multiplier + 0.5).toFixed(2))))}
                      className="flex-1 rounded-md bg-secondary px-3 py-2 text-sm font-medium hover:bg-secondary/80 sm:flex-none"
                    >
                      +0.5x
                    </button>
                  </div>
                </div>
                <Slider
                  value={[multiplier]}
                  onValueChange={(value) => setMultiplier(Number(value[0].toFixed(2)))}
                  min={1.01}
                  max={20}
                  step={0.01}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground sm:text-sm">
                  <span>Min: 1.01x</span>
                  <span>Max: 1000x</span>
                </div>
              </div>

              <div>
                <Label className="mb-2 block text-sm font-medium text-foreground sm:mb-3">
                  Quick Select Multiplier
                </Label>
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {[1.5, 2.0, 3.0, 5.0, 10.0, 20.0, 50.0, 100.0].map((value) => (
                    <button
                      key={value}
                      onClick={() => setMultiplier(value)}
                      className={`rounded-md px-2 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                        multiplier === value
                          ? "bg-pink-500 text-white"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      {value}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-4 sm:space-y-6">
              <div className="rounded-2xl bg-gradient-to-br from-pink-500/10 to-rose-500/10 p-6 ring-1 ring-pink-500/20 sm:p-8">
                <div className="mb-4 text-center text-xs font-medium text-muted-foreground sm:mb-6 sm:text-sm">
                  Your Bet
                </div>
                <div className="mb-6 text-center text-3xl font-bold text-foreground sm:mb-8 sm:text-4xl">
                  PKR {betAmount.toLocaleString()}
                </div>

                <div className="mb-4 text-center text-xs font-medium text-muted-foreground sm:mb-6 sm:text-sm">
                  Multiplier
                </div>
                <div className="mb-6 text-center text-4xl font-bold text-amber-500 sm:mb-8 sm:text-5xl">
                  {multiplier.toFixed(2)}x
                </div>

                <div className="h-px bg-border/50"></div>

                <div className="mt-6 sm:mt-8">
                  <div className="mb-1 text-center text-xs font-medium text-muted-foreground sm:mb-2 sm:text-sm">
                    Potential Win
                  </div>
                  <div className="text-center text-3xl font-bold text-green-500 sm:text-5xl">
                    PKR {potentialWin.toLocaleString("en-PK", { maximumFractionDigits: 0 })}
                  </div>
                </div>

                <div className="mt-4 sm:mt-6">
                  <div className="mb-1 text-center text-xs font-medium text-muted-foreground sm:mb-2 sm:text-sm">
                    Net Profit
                  </div>
                  <div className="text-center text-2xl font-bold text-pink-500 sm:text-3xl">
                    +PKR {profit.toLocaleString("en-PK", { maximumFractionDigits: 0 })}
                  </div>
                </div>
                <Button 
                  asChild
                  className="mt-6 w-full bg-gradient-to-r from-pink-500 to-rose-500 text-base font-semibold text-white hover:from-pink-600 hover:to-rose-600 sm:mt-8 sm:text-lg"
                  size="lg"
                >
                  <a href="/play">
                    Win PKR {potentialWin.toLocaleString("en-PK", { maximumFractionDigits: 0 })} Now!
                  </a>
                </Button>
              </div>

              <div className="rounded-lg bg-blue-500/10 p-3 text-xs leading-relaxed text-blue-600 dark:text-blue-400 sm:p-4 sm:text-sm">
                <strong>Note:</strong> These calculations show potential winnings. Actual results depend on when you
                cash out. Always play responsibly and within your budget.
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
