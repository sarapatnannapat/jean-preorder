import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JEAN | Pre-order",
  description: "ตรวจสอบสถานะพรีออเดอร์ JEAN"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="th"><body>{children}</body></html>;
}
