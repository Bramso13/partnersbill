import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PartnersBill - LLC Finance Management",
  description: "Manage your LLC clients, invoices, payments and compliance in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
