import type { Metadata } from "next";
import { EB_Garamond, Inter } from "next/font/google";
import "./global.css";
import { ClerkProvider } from "@clerk/nextjs";
import { cn } from "@/utils";
import { Providers } from "@/Components/providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const eb_garamond = EB_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Onboardly",
  description: "Onboarding simplified, productivity amplified",
  icons: [{ rel: "icon", url: "/ObNoText.svg" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={cn(inter.variable, eb_garamond.variable)}>
        <body className="min-h-[calc(100vh-1px)] flex flex-col font-sans bg-brand-50 text-brand-950 antialiased">
          <main className="relative flex-1 flex flex-col">
            <Providers>{children}</Providers>
          </main>
        </body>
      </html>
    </ClerkProvider>
  );
}
