import type { Metadata } from "next";
import "./globals.css";
import { Provider } from "@/components/provider";

export const metadata: Metadata = {
  title: "Being Fitness",
  description: "Being Fitness high-performance coaching landing page.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
