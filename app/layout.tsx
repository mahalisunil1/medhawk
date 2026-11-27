import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s | Medhawk Innovatives",
    default: "Medhawk Innovatives | Medical & Assistive Equipment Distributor",
  },
  description:
    "Headquartered in Bhubaneswar, Odisha, Medhawk Innovatives Private Limited is a specialized B2B supplier of high-precision scientific, medical, and surgical equipment across Eastern India.",
  keywords: [
    "Medhawk Innovatives",
    "Medical Equipment Distributor",
    "Bhubaneswar Odisha",
    "Healthcare Machinery Wholesale",
    "Assistive Technologies",
    "RoC Cuttack"
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" }
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" }
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      style={{
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif'
      }}
    >
      <body className="min-h-full flex flex-col bg-[var(--dark-color)] text-white">
        <Header />
        <main className="flex-grow pt-[80px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
