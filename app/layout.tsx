
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const pages = [
  { name: "Home", path: "/" },
  { name: "Page-2", path: "/page-2" },
  { name: "Page-3", path: "/page-3" },
  { name: "Page-4", path: "/page-4" },
  { name: "Page-5", path: "/page-5" },
  { name: "Page-6", path: "/page-6" },
  { name: "Page-7", path: "/page-7" },
  { name: "Page-8", path: "/page-8" },
  { name: "Page-9", path: "/page-9" },
  { name: "Page-10", path: "/page-10" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex gap-6 font-bold text-2xl m-10 flex-wrap">
          {pages.map((page) => (
            <Link key={page.path} href={page.path}>
              {page.name}
            </Link>
          ))}
        </div>

        {children}
      </body>
    </html>
  );
}
