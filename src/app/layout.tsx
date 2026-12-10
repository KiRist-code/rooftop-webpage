import type { Metadata } from "next";
import { Montserrat, Montserrat_Alternates, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const montserrat = Montserrat({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-montserrat-next",
});

const montserratAlternates = Montserrat_Alternates({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-montserrat-alternates-next",
});

export const metadata: Metadata = {
  title: "Rooftop",
  description: "We create our music. We make our world.",
  icons: {
		icon: "/assets/logo/rooftop_logo.png",
	},
  openGraph: {
    title: 'Rooftop | Official Label Site',
    description: 'We create our music. We make our world.',
    images: [
      {
        url: '/assets/logo/rooftop_logo.png',
        width: 1200,
        height: 630,
      }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "scroll-smooth", montserrat.variable, montserratAlternates.variable, "font-sans", geist.variable)}
    >
      <body className="min-h-full font-montserrat">{children}</body>
    </html>
  );
}
