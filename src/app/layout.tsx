import type { Metadata } from "next";
import { Poppins, Montserrat } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JACQUARD TECH | Electronic Jacquard Manufacturers — Sankari, Salem",
  description:
    "Electronic Jacquard Manufacturers in Sankari, Salem District, Tamil Nadu. Precision TYPE - 1 Eight Cam (1536+ Hooks), TYPE - 2 Cam With Chain (960+ Hooks), and TYPE - 3 Gear Drive Systems (640+ Hooks).",
  keywords: [
    "Jacquard Tech",
    "Electronic Jacquard Manufacturers",
    "Sankari Jacquard",
    "Salem Electronic Jacquard",
    "TYPE 1 Eight Cam Drive System",
    "TYPE 2 Cam With Chain Drive System",
    "TYPE 3 Gear Drive System",
    "640 Hooks Jacquard",
    "1536 Hooks Jacquard",
  ],
  openGraph: {
    title: "JACQUARD TECH | Precision Technology. Proven Performance.",
    description:
      "Electronic Jacquard Manufacturers in Sankari, Salem. 10+ years of experience and 500+ machines running successfully in the market.",
    type: "website",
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
      id="top"
      className={`${poppins.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="bg-white text-neutral-950 min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
