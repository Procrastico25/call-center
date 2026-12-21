import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TOOLINECALL — Comunicação empresarial",
  description: "Reuniões, equipas e comunicação empresarial numa só plataforma.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt"><body>{children}</body></html>;
}
