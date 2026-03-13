import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


const baseUrl = process.env.NEXT_PUBLIC_SITE_URL!;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: "Nhà Sách Online - Mua sách giá tốt",
    template: "%s | Nhà Sách Online",
  },

  description:
    "Nhà sách online cung cấp hàng ngàn đầu sách hay: kinh doanh, lập trình, văn học, kỹ năng sống với giá tốt và giao hàng nhanh.",

  keywords: [
    "nhà sách online",
    "mua sách online",
    "sách lập trình",
    "sách kinh doanh",
    "sách kỹ năng",
    "book store",
  ],

  authors: [{ name: "Nhà Sách Online" }],
  creator: "Nhà Sách Online",
  publisher: "Nhà Sách Online",

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  openGraph: {
    title: "Nhà Sách Online",
    description:
      "Mua sách online với giá tốt, nhiều thể loại: lập trình, kinh doanh, văn học.",
    url: baseUrl,
    siteName: "Nhà Sách Online",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Nhà Sách Online",
      },
    ],
    locale: "vi_VN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Nhà Sách Online",
    description:
      "Mua sách online với giá tốt, nhiều thể loại sách hay.",
    images: ["/og-image.png"],
  },

  category: "shopping",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}