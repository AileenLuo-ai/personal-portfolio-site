import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aileen Luo - Designer & Developer",
  description: "Personal portfolio of Aileen Luo - UX Designer and Developer with experience at Roblox, LinkedIn, and Kino AI",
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
