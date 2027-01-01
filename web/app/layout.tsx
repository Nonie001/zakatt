import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, Sriracha } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Header } from "./client";
import { address, contact, links } from "./data";
import { Th } from "./thai";
import { FooterPattern, Wave } from "./ui";
import "./globals.css";

const sans = IBM_Plex_Sans_Thai({ variable: "--font-sans", subsets: ["thai", "latin"], weight: ["400", "500", "600", "700"] });
const hand = Sriracha({ variable: "--font-hand", subsets: ["thai", "latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "กองซะกาต สำนักจุฬาราชมนตรี | Zakat Sheikhul Islam Thailand", template: "%s | กองซะกาต สำนักจุฬาราชมนตรี" },
  description: "ข้อมูลซะกาต ผลการดำเนินงาน และช่องทางจ่ายซะกาตของกองซะกาต สภาเครือข่ายฯ สำนักจุฬาราชมนตรี",
  // ยังเป็นร่าง: เอาออกเมื่อผู้ว่าจ้างยืนยันเนื้อหาและเลขบัญชีแล้ว
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="th" className={`${sans.variable} ${hand.variable}`}>
      <body>
        <div className="page">
          <a className="skip" href="#main">ข้ามไปเนื้อหา</a>
          <Header />
          {children}
          <footer>
            <Wave color="ink" />
            <div className="wrap">
              <Image src="/img/logo-white.webp" width={990} height={610} alt="Zakat Sheikhul Islam Thailand" sizes="220px" />
              <address>
                <h2><Th>กองซะกาต สภาเครือข่ายฯ สำนักจุฬาราชมนตรี</Th></h2>
                <p><MapPin aria-hidden="true" />{address}</p>
                <p><a href={contact.tel}><Phone aria-hidden="true" />{contact.phone}</a></p>
                <p><a href={`mailto:${contact.email}`}><Mail aria-hidden="true" />{contact.email}</a></p>
              </address>
              <nav aria-label="เมนูท้ายหน้า">{[...links, ["/pay", "จ่ายซะกาต"]].map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
            </div>
            <FooterPattern />
          </footer>
        </div>
      </body>
    </html>
  );
}
