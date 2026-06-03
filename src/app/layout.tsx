import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Fardhan Maulana Yunandar | Junior Web Developer Portfolio',
  description: 'Explore the portfolio of Fardhan Maulana Yunandar, a passionate junior web developer specializing in responsive and dynamic web applications with modern frameworks.',
  keywords: ["junior web developer, Fardhan Maulana Yunandar, portfolio, web development, React, Next.js, Node.js, frontend, backend, projects"],
  openGraph: {
    "title": "Fardhan Maulana Yunandar | Junior Web Developer Portfolio",
    "description": "Explore the portfolio of Fardhan Maulana Yunandar, a passionate junior web developer specializing in responsive and dynamic web applications with modern frameworks.",
    "url": "https://fardhanmaulana.dev",
    "siteName": "Fardhan Maulana Yunandar Portfolio",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/businesswoman-analyzing-financial-growth-report-typing-company-strategy-computer-keyboard-executive-manager-working-late-night-marketing-project-startup-office-close-up_482257-74982.jpg",
        "alt": "Fardhan Maulana Yunandar's coding setup"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Fardhan Maulana Yunandar | Junior Web Developer Portfolio",
    "description": "Explore the portfolio of Fardhan Maulana Yunandar, a passionate junior web developer specializing in responsive and dynamic web applications with modern frameworks.",
    "images": [
      "http://img.b2bpic.net/free-photo/businesswoman-analyzing-financial-growth-report-typing-company-strategy-computer-keyboard-executive-manager-working-late-night-marketing-project-startup-office-close-up_482257-74982.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
