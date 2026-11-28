import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://scissor.byteflyo.shop"),
  title: "Scissor | Hair Salon in Brooklyn, Cuts and Colour",
  description:
    "Scissor Hair Studio in Brooklyn — cuts, colour and grooming for every head of hair. Twelve stylists, one open floor, transparent pricing. Tue–Sun, 9 am to 8 pm.",
  openGraph: {
    title: "Scissor | Hair Salon in Brooklyn, Cuts and Colour",
    description:
      "Cuts, colour and grooming for every head of hair. Tailored to your texture, your lifestyle and the look you actually want.",
    images: ["/photos/p02-hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#F7F5F0] font-sans text-[#1C1917]">
        {children}
        <Toaster
          position="bottom-center"
          toastOptions={{
            duration: 5000,
            style: {
              background: "#2F2A26",
              color: "#F7F5F0",
              borderRadius: 16,
              fontSize: 15,
              fontWeight: 500,
              padding: "12px 18px",
            },
            success: { iconTheme: { primary: "#92745B", secondary: "#F7F5F0" } },
          }}
        />
      </body>
    </html>
  );
}
