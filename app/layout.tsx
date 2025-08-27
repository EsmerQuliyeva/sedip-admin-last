import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "next-themes";
import { Geist } from "next/font/google"; // əgər sən Geist fontunu belə import edirsənsə
import Navbar from "@/components/navbar/navbar";
// SEO metadata
export const metadata: Metadata = {
  title: "Next App with Supabase",
  description: "Xəbər saytı Supabase və Next.js ilə",
};

// Əgər Geist fontunu manual import etmisənsə:
const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} antialiased`}>
        {/* Bütün səhifələr üçün ümumi provider */}
        <Navbar />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Bütün səhifələrin içində olacaq hissə */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
