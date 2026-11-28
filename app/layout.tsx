import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// General Sans is the original site's typeface (Fontshare, self-hosted woff2).
// Used by the Visit + Lookbook sections only, via the `font-general` utility.
const generalSans = localFont({
  variable: "--font-general-sans",
  display: "swap",
  src: [
    {
      path: "../public/fonts/general-sans-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/general-sans-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://scissor.byteflyo.shop"),
  title: "Scissor | Hair Salon in Brooklyn, Cuts and Colour",
  description:
    "Scissor is a hair studio in Williamsburg, Brooklyn. Cuts, skin fades, colour and grooming for every head of hair. Book your chair today.",
  openGraph: {
    title: "Scissor | Hair Salon in Brooklyn, Cuts and Colour",
    description:
      "Scissor is a hair studio in Williamsburg, Brooklyn. Cuts, skin fades, colour and grooming for every head of hair. Book your chair today.",
    images: ["/photos/h1-blowdry.webp"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${generalSans.variable} h-full antialiased`}
    >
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
