import { ArrowRight, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { contact } from "../data";
import { Th } from "../thai";
import { Closing, CollageHero } from "../ui";
import { categories, knowledge } from "./categories";

export const metadata: Metadata = { title: "คำนวณซะกาต 7 ประเภท", description: "เลือกประเภทซะกาตที่ตรงกับคุณ ฟิตเราะฮ์ ออมและลงทุน รายได้ ธุรกิจ ปศุสัตว์ เกษตร สมบัติและแร่ แล้วคำนวณทีละขั้น" };

export default function ZakatHub() {
  return (
    <main id="main">
      <CollageHero tone="calculator-hub" title="คำนวณซะกาต" lead="เลือกประเภทที่ตรงกับคุณ แล้วกรอกทีละขั้น ระบบเทียบเกณฑ์และแสดงที่มาของตัวเลขให้"
        photos={[{ src: "team", alt: "ทีมอาสาสมัครและเจ้าหน้าที่กองซะกาต" }, { src: "n-rice", alt: "จุฬาราชมนตรีและคณะบนเวทีกับถุงข้าวสารซะกาตฟิฏร์" }, { src: "house", alt: "บ้านยกพื้นริมน้ำที่ทีมงานลงพื้นที่เยี่ยม" }]}
        pills={[["7", "ประเภทซะกาต"], ["2.5%", "ของทรัพย์สินสุทธิ"]]}>
        <div className="cta"><Link className="btn" href="/calculator/savings">เริ่มจากเงินออม</Link><Link className="text-link" href="/calculator/guide">ซะกาตคืออะไร</Link></div>
      </CollageHero>
      <div className="wrap hub">
        <h2 className="sr">ซะกาต 7 ประเภท</h2>
        <ul className="kinds">
          {categories.map((c) => (
            <li key={c.href}><Link href={c.href} className={c.tone}>
              <i><Image src={`/img/${c.src}.webp`} width={560} height={560} alt="" sizes="(max-width: 600px) 180px, 280px" /></i>
              <span><b><Th>{c.title}</Th></b><small><Th>{c.short}</Th></small></span>
              <ArrowRight aria-hidden="true" />
            </Link></li>
          ))}
        </ul>
        <section className="learn">
          <h2><Th>อ่านก่อนคำนวณ</Th></h2>
          <ul>{knowledge.map(([href, title, Icon]) => <li key={href}><Link href={href}><Icon aria-hidden="true" /><span><Th>{title}</Th></span></Link></li>)}</ul>
          <p>ไม่แน่ใจว่าเป็นประเภทไหน <a href={contact.tel}><Phone aria-hidden="true" />โทร {contact.phone}</a></p>
        </section>
      </div>
      <Closing />
    </main>
  );
}
