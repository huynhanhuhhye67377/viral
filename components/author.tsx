import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { CheckCircle, Star, Calendar, ThumbsUp, Award } from "lucide-react"

export function AuthorInfo() {
  return (
    <section id="author" className="px-3 py-12 sm:px-4 sm:py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <Card className="border-border/50 bg-card p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-12">
            {/* Left - Avatar & Stats */}
            <div className="md:col-span-4">
              <div className="flex flex-col items-center text-center">
                {/* Avatar */}
                <div className="relative mb-4">
                  <Avatar className="h-32 w-32 sm:h-40 sm:w-40">
                    <AvatarImage 
                      src="/author.png" 
                      alt="Gambling Expert"
                    />
                  </Avatar>
                </div>

                {/* Name & Title */}
                <h3 className="text-xl font-bold text-foreground">Ali Akbar</h3>
                <p className="mb-4 text-pink-500 font-medium">Gambling Expert</p>

                {/* Rating */}
                {/* <div className="mb-6 flex items-center justify-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500">
                    <span className="text-sm font-bold text-white">4.9</span>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div> */}

                {/* Quick Stats */}
                <div className="grid w-full grid-cols-2 gap-3">
                  <div className="rounded-lg bg-blue-50 p-3 dark:bg-blue-950/30">
                    <Calendar className="mx-auto mb-1 h-5 w-5 text-blue-500" />
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-bold text-foreground">10+ Years</p>
                  </div>
                  <div className="rounded-lg bg-green-50 p-3 dark:bg-green-950/30">
                    <ThumbsUp className="mx-auto mb-1 h-5 w-5 text-green-500" />
                    <p className="text-sm text-muted-foreground">Reviews</p>
                    <p className="font-bold text-foreground">500+</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Info */}
            <div className="md:col-span-8">
              <div className="mb-6 flex items-start gap-3">
                <div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">Why Trust My Reviews?</h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    With over 10 years in the gambling industry, I've tested hundreds of casinos and games. 
                    My recommendations are based on thorough testing of security, fairness, and player experience.
                  </p>
                </div>
              </div>

              {/* Key Points */}
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-green-500/20 p-1">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">100% Independent Testing</h4>
                    <p className="text-sm text-muted-foreground">
                      Every casino is tested for license validity, security, and game fairness
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-green-500/20 p-1">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Focus on Pakistani Players</h4>
                    <p className="text-sm text-muted-foreground">
                      Special attention to PKR support, local payments, and regional accessibility
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="mt-1 h-5 w-5 rounded-full bg-green-500/20 p-1">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Real Player Experience</h4>
                    <p className="text-sm text-muted-foreground">
                      Testing includes actual deposits, gameplay, and withdrawals
                    </p>
                  </div>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="mt-8 rounded-lg bg-gradient-to-r from-pink-500/10 to-rose-500/10 p-4">
                <p className="text-sm text-muted-foreground italic">
                  <span className="font-semibold">Note:</span> My goal is to provide honest, unbiased reviews 
                  to help players make informed decisions. Always gamble responsibly.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}