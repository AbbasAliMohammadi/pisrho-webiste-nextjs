import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Layout/Header";
import Footer from "@/components/Layout/Footer";
import { ThemeProvider } from "next-themes";
import 'primereact/resources/primereact.min.css';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import ScrollToTop from "@/components/ScrollToTop";
import { SessionProvider } from "next-auth/react";
import RouteBreadcrumb from '@/components/Common/RouteBreadcrumb';
const font = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.className}`} dir="rtl">
        <SessionProvider>
        <ThemeProvider
          attribute="class"
          enableSystem={true}
          defaultTheme="light"
        >
          <Header />
          <RouteBreadcrumb />
          {children}
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
