import type { Metadata } from "next";
import "./globals.css";
import AntdProvider from "@/components/providers/AntdProvider";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import AuthProvider from "@/components/providers/AuthProvider";

import { ThemeProvider } from "@/components/providers/ThemeProvider";

export const metadata: Metadata = {
  title: "ShopAccVN - Shop Acc Game Uy Tín | Mua Bán Nick Game Giá Rẻ",
  description: "ShopAccVN - Shop bán acc game uy tín hàng đầu Việt Nam. Mua nick Liên Quân, Free Fire, Genshin Impact, Valorant giá rẻ. Bảo hành 24h, hỗ trợ nhanh chóng.",
  keywords: "shop acc game, mua nick game, bán acc liên quân, acc free fire, nick genshin impact, acc valorant, mua acc game giá rẻ",
  openGraph: {
    title: "ShopAccVN - Shop Acc Game Uy Tín Hàng Đầu",
    description: "Mua bán acc game uy tín, giá rẻ. Đa dạng game: Liên Quân, Free Fire, Genshin Impact, Valorant...",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Be+Vietnam+Pro:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ThemeProvider>
          <AntdRegistry>
            <AuthProvider>
              <AntdProvider>
                {children}
              </AntdProvider>
            </AuthProvider>
          </AntdRegistry>
        </ThemeProvider>
      </body>
    </html>
  );
}
