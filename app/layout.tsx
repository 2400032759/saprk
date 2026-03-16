import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Import Outfit
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SparkEdX - Summer Skills Camp",
  description: "Build a strong learning foundation for your child with our exclusive Summer Skills Camp. Live classes in Phonics, Vedic Maths, and Handwriting.",
  icons: {
    icon: "https://image2url.com/r2/default/images/1771260837285-39f95ed9-8b5c-4463-a2ee-90c2aac20458.png",
    shortcut: "https://image2url.com/r2/default/images/1771260837285-39f95ed9-8b5c-4463-a2ee-90c2aac20458.png",
    apple: "https://image2url.com/r2/default/images/1771260837285-39f95ed9-8b5c-4463-a2ee-90c2aac20458.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
