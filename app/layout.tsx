import type { Metadata } from "next" ;
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap" ,
} );

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = 
{
  title: "Karthik A | Software Engineer" ,
  description: "Portfolio of Karthik A, Software Engineer at ThoughtFocus, specializing in backend development, Android POS payment systems, and systems engineering.",
  keywords: [
    "Karthik A",
    "Software Engineer",
    "Backend Developer",
    "Android POS",
    "EMV Level 2",
    "ISO 8583",
    "Spring Boot",
    ".NET Developer",
    "ThoughtFocus",
    "Bengaluru"
  ],
  authors: [{ name: "Karthik A" }],
  creator: "Karthik A",
  metadataBase: new URL("https://karthiksrb.github.io"), // Standard fallback for og:image
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://github.com/karthiksrb",
    title: "Karthik A | Software Engineer",
    description: "Software Engineer specializing in backend engineering, Android POS payments, and modern web development.",
    siteName: "Karthik A Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Karthik A | Software Engineer",
    description: "Software Engineer specializing in backend engineering, Android POS payments, and modern web development.",
  },
  robots: 
  {
    index: true,
    follow: true,
  },
} ;


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return  (
    <html lang="en" className={cn(inter.variable, spaceGrotesk.variable, jetbrainsMono.variable, "dark")} style={{ colorScheme: "dark" }}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground selection:bg-accent/30 selection:text-accent">
        {children}
      </body>
    </html>
  );
}
