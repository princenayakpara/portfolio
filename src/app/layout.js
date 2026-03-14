import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Prince Nayakpara | Full Stack Developer & UI/UX Designer",
  description:
    "Full Stack Developer and UI/UX Designer from India. Building scalable web experiences with React, Next.js, Node.js. Passionate about modern web apps and clean design.",
  keywords: ["Full Stack Developer", "UI/UX Designer", "React", "Next.js", "India", "Prince Nayakpara"],
  openGraph: {
    title: "Prince Nayakpara | Full Stack Developer",
    description: "Building scalable web experiences. Full Stack Developer & UI/UX Designer.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Nayakpara | Full Stack Developer",
  },
  robots: "index, follow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-dark-950 text-slate-100">
        <ScrollProgress />
        <Nav />
        {children}
      </body>
    </html>
  );
}
