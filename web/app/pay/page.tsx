import { CirclePlay, Landmark, Mail, ReceiptText, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { categories } from "../calculator/categories";
import { ReceiptForm } from "../client";
import { contact, fatwas, totals } from "../data";
import { Th } from "../thai";
import { AccountCard, CollageHero, Curves, Strip, Wave } from "../ui";

export const metadata: Metadata = { title: "จ่ายซะกาต", description: "เลขบัญชีสำหรับโอนซะกาต วิธีขอใบเสร็จ และคำถามก่อนจ่ายซะกาต" };

// ตอนที่ช่วยให้ผู้อ่านรู้ว่าทรัพย์สินของตนเข้าข่ายหรือไม่ (เลขคือเลขตอน)
const before = [4, 1, 2, 6, 8, 10, 11, 12].map((ep) => fatwas[ep - 1]);

export default function Pay() {
  return (
    <main id="main">
      <CollageHero tone="green" title="จ่ายซะกาต" lead="โอนเข้าบัญชีกองซะกาต เก็บสลิปไว้ แล้วขอใบเสร็จ"
        photos={[{ src: "n-rice", alt: "จุฬาราชมนตรีและคณะบนเวทีกับถุงข้าวสารซะกาตฟิฏร์" }, { src: "podium", alt: "แท่นพิธีกองซะกาต ข้อความซะกาตเปลี่ยนชีวิต" }, { src: "leaders", alt: "จุฬาราชมนตรีและคณะผู้ขับเคลื่อนกองซะกาต" }]}
        pills={[[totals.people, "คนได้รับแล้ว"], [`${totals.assisted}`, "จังหวัด"]]}>
        <AccountCard />
        <p className="safe"><ShieldCheck aria-hidden="true" /><span>เว็บไซต์นี้ไม่ตัดบัตรและไม่รับชำระเงินออนไลน์</span></p>
      </CollageHero>
      <Strip items={[
        { icon: Landmark, title: "โอนเข้าบัญชี", text: "คัดลอกเลขบัญชีด้านบน" },
        { icon: ReceiptText, title: "เก็บสลิป", text: "ใช้เป็นหลักฐานการโอน" },
        { icon: Mail, title: "ขอใบเสร็จ", text: "กรอกแบบฟอร์มท้ายหน้านี้", href: "#receipt" },
      ]} />

      <section className="section">
        <Curves right />
        <div className="wrap two top">
          <div>
            <h2>ต้องจ่ายเท่าไร</h2>
            <p className="lead"><Th>กรอกทรัพย์สินและเลือกหลักเกณฑ์ แล้วดูยอดพร้อมที่มาของทุกตัวเลข</Th></p>
            <ul className="mini">{categories.map((c) => <li key={c.href}><Link href={c.href} className={c.tint}><Image src={`/img/${c.src}.webp`} width={160} height={160} alt="" sizes="88px" /><span><Th>{c.title}</Th></span></Link></li>)}</ul>
            <div className="cta"><Link className="btn" href="/calculator">คำนวณซะกาต</Link><a className="text-link" href={contact.tel}>โทร {contact.phone}</a></div>
          </div>
          <div>
            <h2>ทรัพย์สินของคุณเข้าข่ายไหม</h2>
            <ul className="questions">{before.map((q) => <li key={q.src}><a href={q.href} target="_blank" rel="noopener"><CirclePlay aria-hidden="true" /><span><Th>{q.title}</Th></span><span className="sr"> เปิดวิดีโอในแท็บใหม่</span></a></li>)}</ul>
          </div>
        </div>
        <Wave color="sand" />
      </section>

      <section className="section sand lattice last" id="receipt">
        <div className="wrap two top">
          <div>
            <h2>ขอใบเสร็จ</h2>
            <p className="lead"><Th>กรอกข้อมูลการโอน ระบบจะเปิดอีเมลพร้อมข้อความให้ แนบสลิปแล้วกดส่ง เจ้าหน้าที่จะตรวจยอดและออกใบเสร็จ</Th></p>
            <p className="source">ข้อมูลที่กรอกไม่ถูกเก็บไว้ในเว็บไซต์นี้</p>
          </div>
          <ReceiptForm />
        </div>
      </section>
    </main>
  );
}
