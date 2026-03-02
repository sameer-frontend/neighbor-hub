import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { NavigationProgress } from "@/components/NavigationProgress";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NeighborHub — Your Community, Connected",
  description:
    "A modern community platform for neighbors to share events, announcements, discussions, and help requests. Stay connected with the people around you.",
  keywords: ["community", "neighborhood", "events", "local", "social"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-zinc-50 dark:bg-zinc-950`}
      >
        <NavigationProgress />
        <Navbar />
        <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        <footer className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-zinc-400 dark:text-zinc-500">
                &copy; {new Date().getFullYear()} NeighborHub. Built for communities, by communities.
              </p>
              <div className="flex items-center gap-1 text-sm text-zinc-400 dark:text-zinc-500">
                Made with
                <span className="text-rose-500 animate-pulse">❤</span>
                for neighbors everywhere
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
