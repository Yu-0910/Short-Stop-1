import type React from "react"
import type { Metadata } from "next"
import { Noto_Sans_JP, Bebas_Neue } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import Script from "next/script"
import "./globals.css"

const notoSansJP = Noto_Sans_JP({
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
})

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
})

export const metadata: Metadata = {
  title: "Short-Stop - プロ野球選手データベース",
  description: "NPB（日本プロ野球）選手の詳細な成績データを確認できるサイト",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} ${bebasNeue.variable} font-sans antialiased`}>
        {children}
        <Analytics />
        {/* Format .num-avg values to ".316" style on hydration as a safety net */}
        <Script id="avg-format" strategy="afterInteractive">
          {`
            (function(){
              function formatAvgStr(s){
                if(s==null) return "—";
                var m = String(s).match(/^\s*0?\.(\d{1,3})\s*$/);
                if(!m) return String(s);
                return "." + (m[1] + "000").slice(0,3);
              }
              document.addEventListener('DOMContentLoaded', function(){
                document.querySelectorAll('.num-avg').forEach(function(el){
                  el.textContent = formatAvgStr(el.textContent);
                });
              });
            })();
          `}
        </Script>
      </body>
    </html>
  )
}
