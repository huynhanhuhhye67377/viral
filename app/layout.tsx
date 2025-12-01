// import type React from "react"
// import type { Metadata, Viewport } from "next"
// import { Inter, Space_Grotesk } from "next/font/google"
// import { Analytics } from "@vercel/analytics/next"
// import "./globals.css"

// const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
// const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" })

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   maximumScale: 5,
//   userScalable: true,
//   themeColor: [
//     { media: "(prefers-color-scheme: light)", color: "#ffffff" },
//     { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
//   ],
// }

// export const metadata: Metadata = {
//   title: "Chicken Road 2 - Ultimate Crash Game | 98% RTP | Play in Pakistan",
//   description:
//     "Play Chicken Road 2, the #1 crash game in Pakistan with 98% RTP and up to 1000x multiplier. Join 50,000+ players winning big. PKR accepted, fast withdrawals, mobile-optimized.",
//   keywords:
//     "chicken road 2, crash game pakistan, online casino games, pkr casino, chicken game, crash game 98% rtp, multiplier game, pakistan online gaming, chicken road game, play chicken road 2, chicken road 2 pakistan, online betting pk, best crash game, chicken road 2 strategy, chicken road 2 tips, chicken road 2 demo, chicken road 2 mobile, chicken road 2 casino, chicken road 2 winnings",
//   authors: [{ name: "Chicken Road 2" }],
//   openGraph: {
//     type: "website",
//     locale: "en_PK",
//     url: "https://viralcommunications.pk",
//     title: "Chicken Road 2 - Ultimate Crash Game | 98% RTP",
//     description: "Experience the thrill of Pakistan's most popular crash game. 98% RTP, 1000x multiplier, PKR support.",
//     siteName: "Chicken Road 2",
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: "Chicken Road 2 - Ultimate Crash Game",
//     description: "Play the #1 crash game in Pakistan with 98% RTP and massive multipliers",
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-video-preview": -1,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//     },
//   },
// }

// export default function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode
// }>) {
//   return (
//     <html lang="en-PK" className={`${inter.variable} ${spaceGrotesk.variable}`}>
//       <body className="font-sans antialiased">
//         {children}
//         <Analytics />
//       </body>
//     </html>
//   )
// }




import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" })

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
}

export const metadata: Metadata = {
  title: "Chicken Road 2 - Ultimate Crash Game | 98% RTP | Play in Pakistan",
  description:
    "Play Chicken Road 2, the #1 crash game in Pakistan with 98% RTP and up to 1000x multiplier. Join 50,000+ players winning big. PKR accepted, fast withdrawals, mobile-optimized.",
  keywords:
    "chicken road 2, crash game pakistan, online casino games, pkr casino, chicken game, crash game 98% rtp, multiplier game, pakistan online gaming, chicken road game, play chicken road 2, chicken road 2 pakistan, online betting pk, best crash game, chicken road 2 strategy, chicken road 2 tips, chicken road 2 demo, chicken road 2 mobile, chicken road 2 casino, chicken road 2 winnings",
  authors: [{ name: "Ali Akbar" }, { name: "Chicken Road 2" }],
  creator: "Ali Akbar",
  publisher: "Viral Communications",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://viralcommunications.pk"),
  alternates: {
    canonical: "/",
    languages: {
      'en-PK': '/',
    },
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "https://viralcommunications.pk",
    title: "Chicken Road 2 - Ultimate Crash Game | 98% RTP",
    description: "Experience the thrill of Pakistan's most popular crash game. 98% RTP, 1000x multiplier, PKR support.",
    siteName: "Chicken Road 2",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Chicken Road 2 Crash Game",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ChickenRoad2PK",
    creator: "@AliAkbarPK",
    title: "Chicken Road 2 - Ultimate Crash Game",
    description: "Play the #1 crash game in Pakistan with 98% RTP and massive multipliers",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // verification: {
  //   google: "your-google-verification-code",
  //   yandex: "your-yandex-verification-code",
  //   yahoo: "your-yahoo-verification-code",
  //   other: {
  //     "facebook-domain-verification": "your-facebook-verification-code",
  //   },
  // },
  // category: "gambling",
  // other: {
  //   "apple-itunes-app": "app-id=123456789",
  //   "facebook-app-id": "1234567890",
  //   "og:price:amount": "0",
  //   "og:price:currency": "PKR",
  // },
}

// FAQ данные для JSON-LD
const faqData = [
  {
    question: "What is Chicken Road 2?",
    answer: "Chicken Road 2 is an innovative crash game developed by InOut Games that combines arcade-style gameplay with multiplier mechanics. Players guide a chicken across the road while their bet multiplier increases, deciding when to cash out before the chicken gets caught. With a 98% RTP and multipliers up to 1000x, it offers thrilling gameplay with excellent winning potential."
  },
  {
    question: "How does Chicken Road 2 work?",
    answer: "The game is simple: place your bet, watch the chicken move across the road, and cash out before it gets caught. Each successful step increases your multiplier. You can set auto cash-out at your desired multiplier or manually cash out at any time. The key is timing - cash out too early and you miss bigger wins, too late and you lose everything."
  },
  {
    question: "What is the RTP of Chicken Road 2?",
    answer: "Chicken Road 2 has a Return to Player (RTP) rate of 98%, which is exceptionally high for crash games. This means that over time, the game returns 98% of all wagered money back to players in winnings. The high RTP makes it one of the fairest crash games available in the Pakistani market."
  },
  {
    question: "What are the minimum and maximum bets?",
    answer: "The minimum bet in Chicken Road 2 is PKR 10, making it accessible to all players. The maximum bet is PKR 10,000 per round. With the maximum multiplier of 1000x, the potential maximum win is PKR 10,000,000 from a single round."
  },
  {
    question: "Can I play Chicken Road 2 on mobile?",
    answer: "Yes! Chicken Road 2 is fully optimized for mobile devices. You can play on smartphones and tablets using any modern web browser. The game interface adapts perfectly to smaller screens while maintaining all functionality, including quick cash-out buttons and live statistics."
  },
  {
    question: "Is Chicken Road 2 provably fair?",
    answer: "Absolutely. Chicken Road 2 uses a provably fair system that ensures complete transparency and randomness. Each game round uses cryptographic hashing to generate results that cannot be predicted or manipulated. Players can verify the fairness of any round using the provided hash and seed information."
  },
  {
    question: "What payment methods can I use in Pakistan?",
    answer: "Pakistani players can use various payment methods including Easypaisa, JazzCash, bank transfers, and cryptocurrency options depending on the casino. All listed casinos on this page support PKR deposits and withdrawals, making transactions convenient and familiar for local players."
  },
  {
    question: "How do I cash out my winnings?",
    answer: "Simply click the 'Cash Out' button during gameplay when you want to secure your winnings at the current multiplier. You can also set an auto cash-out target before the round starts, and the system will automatically cash out when that multiplier is reached. Winnings are instantly credited to your casino account balance."
  },
  {
    question: "What strategies work best for Chicken Road 2?",
    answer: "Popular strategies include: (1) Conservative play - cashing out at low multipliers (1.5x-2.5x) for consistent small wins, (2) Balanced approach - targeting medium multipliers (3x-7x) with moderate risk, (3) Martingale - doubling bets after losses to recover, and (4) Setting strict auto cash-out limits to avoid emotional decisions. Always manage your bankroll responsibly."
  },
  {
    question: "Are there any bonuses for Chicken Road 2?",
    answer: "Yes! Many casinos offer welcome bonuses, deposit bonuses, and free spins that can be used on Chicken Road 2. Check our recommended casinos section for exclusive bonus offers. Common promotions include 350%+ welcome bonuses, cashback on losses, and loyalty rewards for regular players."
  },
  {
    question: "How fast are withdrawals?",
    answer: "Withdrawal speed depends on your chosen casino and payment method. E-wallets like Easypaisa and JazzCash typically process within 24 hours. Bank transfers may take 1-3 business days. Cryptocurrency withdrawals are usually the fastest, often processed within minutes to a few hours."
  },
  {
    question: "Is online gaming legal in Pakistan?",
    answer: "Online gaming regulations in Pakistan are complex. While some forms of online betting are restricted, many Pakistani players use international licensed casinos without issues. We recommend playing only at properly licensed and regulated offshore casinos that accept Pakistani players. Always check local laws and gamble responsibly."
  }
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://viralcommunications.pk/#author",
        "name": "Viral Communications",
        "url": "https://viralcommunications.pk",
        "logo": {
          "@type": "ImageObject",
          "url": "https://viralcommunications.pk/logo2.webp",
          "width": 300,
          "height": 100
        },
        "sameAs": [
          "https://facebook.com/ChickenRoad2PK",
          "https://twitter.com/ChickenRoad2PK",
          "https://instagram.com/ChickenRoad2PK"
        ],
        "description": "Leading gaming review platform in Pakistan providing trusted casino and game recommendations",
        "address": {
          "@type": "PostalAddress",
          "addressCountry": "PK",
          "addressRegion": "Punjab"
        }
      },
      {
        "@type": "Person",
        "@id": "https://viralcommunications.pk/#author",
        "name": "Ali Akbar",
        "jobTitle": "Gambling Expert & Casino Analyst",
        "image": "https://viralcommunications.pk/author.png",
        "description": "Professional gambling expert with 10+ years experience specializing in crash games and casino reviews for Pakistani players.",
        "homeLocation": {
          "@type": "City",
          "name": "Lahore",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "PK",
            "addressRegion": "Punjab"
          }
        },
        "affiliation": {
          "@type": "Organization",
          "name": "Viral Communications",
          "@id": "https://viralcommunications.pk/#author"
        },
        "knowsAbout": [
          "Online Casinos in Pakistan",
          "Crash Games",
          "Chicken Road 2",
          "PKR Payments",
          "Gambling Safety",
          "Bonus Optimization"
        ],
        "sameAs": [
          "https://twitter.com/AliAkbarPK",
          "https://linkedin.com/in/aliakbar-pk"
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://viralcommunications.pk/",
        "url": "https://viralcommunications.pk",
        "name": "Chicken Road 2 Guide",
        "description": "Complete guide to Chicken Road 2 crash game in Pakistan",
        "publisher": {
          "@id": "https://viralcommunications.pk/#author"
        },
        "inLanguage": "en-PK"
      },
      {
        "@type": "Article",
        "@id": "https://viralcommunications.pk/",
        "headline": "Chicken Road 2 - Ultimate Crash Game | 98% RTP | Play in Pakistan",
        "datePublished": "2024-01-01",
        "dateModified": new Date().toISOString().split('T')[0],
        "author": {
          "@id": "https://viralcommunications.pk/#author"
        },
        "publisher": {
          "@id": "https://viralcommunications.pk/#author"
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": "https://viralcommunications.pk"
        },
        "articleBody": "Complete guide to playing Chicken Road 2 crash game in Pakistan with 98% RTP, up to 1000x multiplier, PKR support, and expert strategies.",
        "keywords": "chicken road 2, crash game pakistan, online casino games, pkr casino",
        "wordCount": 2500,
        "image": {
          "@type": "ImageObject",
          "url": "https://viralcommunications.pk/baner.webp",
          "width": 1200,
          "height": 630
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqData.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://viralcommunications.pk"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Chicken Road 2 Guide",
            "item": "https://viralcommunications.pk/#overview"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Play Now",
            "item": "https://viralcommunications.pk/#how-to-play"
          }
        ]
      }
    ]
  }

  return (
    <html lang="en-PK" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        
        {/* Google Analytics */}
        {/* <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID || 'GA_MEASUREMENT_ID'}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID || 'GA_MEASUREMENT_ID'}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        /> */}
        
        {/* Google Tag Manager */}
        {/* <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','${process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXX'}');
            `,
          }}
        /> */}

        {/* Microsoft Clarity */}
        {/* <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                  t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                  y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID || 'YOUR_PROJECT_ID'}");
            `,
          }}
        /> */}

        {/* Basic SEO Meta */}
        <link rel="canonical" href="https://viralcommunications.pk" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="geo.region" content="PK-PB" />
        <meta name="geo.placename" content="Lahore" />
        <meta name="geo.position" content="31.5204;74.3587" />
        <meta name="ICBM" content="31.5204, 74.3587" />
        <meta name="twitter:data1" content="PKR" />
        <meta name="twitter:label1" content="Currency" />
        <meta name="twitter:data2" content="⭐4.9" />
        <meta name="twitter:label2" content="Rating" />
        
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-SK9E171EDP"
        ></script>

        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-SK9E171EDP');
            `,
          }}
        />

        {/* Facebook Pixel
        <Script
          id="facebook-pixel"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID || 'YOUR_PIXEL_ID'}');
              fbq('track', 'PageView');
            `,
          }}
        />
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${process.env.NEXT_PUBLIC_FB_PIXEL_ID || 'YOUR_PIXEL_ID'}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript> */}
      </head>
      <body className="font-sans antialiased">
        {/* Google Tag Manager (noscript) */}
        {/* <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${process.env.NEXT_PUBLIC_GTM_ID || 'GTM-XXXXXXX'}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript> */}
        
        {children}
        <Analytics />
      </body>
    </html>
  )
}
