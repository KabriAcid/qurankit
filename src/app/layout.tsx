import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "@/styles/globals.css";
import { Providers } from "@/providers";
import { RootLayout } from "@/components/layout/root-layout";
import NextTopLoader from "nextjs-toploader";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Quran Reader",
  description: "A premium, elegant Quran reading experience",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={figtree.variable}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri+Quran&display=swap"
          rel="stylesheet"
          precedence="default"
        />
      </head>
      <body className="font-sans">
        <NextTopLoader color="#16a34a" showSpinner={false} height={3} />
        <Providers>
          <RootLayout>{children}</RootLayout>
        </Providers>
      </body>
    </html>
  );
}
