import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {ThemeProvider} from './provider';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bhuwan Chhimal — Technical SEO & Web Development",
  description:
    "Technical SEO specialist and full stack web developer from Nepal. Crawl, indexation, structured data, Core Web Vitals and MERN stack development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
      <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
      </body>
    </html>
  );
}
