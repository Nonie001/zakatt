import { ArrowLeft, ArrowRight, CirclePlay } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { fatwas } from "../data";
import { Th } from "../thai";
import { BlobHero } from "../ui";
import { categories } from "./categories";
import { Switch } from "./switch";

const Hero = ({ title, lead, src, tone }: { title: string; lead: string; src: string; tone: string }) => (
  <BlobHero compact tone={tone} title={title} lead={lead}
    back={<Link className="back" href="/calculator"><ArrowLeft aria-hidden="true" />ซะกาตทุกประเภท</Link>}
    aside={<div className="collage mark"><div className="tile"><Image src={`/img/${src}.webp`} width={560} height={560} alt="" sizes="(max-width: 860px) 170px, 300px" preload /></div></div>} />
);

/** โครงหน้าของแต่ละประเภท: แถบสลับประเภท สรุปเกณฑ์ เครื่องคำนวณ แล้วจึงคลิปที่เกี่ยวข้อง */
export function CategoryPage({ href, title, lead, episodes, children }: { href: string; title: string; lead: string; episodes?: number[]; children: ReactNode }) {
  const c = categories.find((x) => x.href === href)!;
  return (
    <main id="main">
      <Hero title={title} lead={lead} src={c.src} tone={c.tone} />
      <div className="wrap zakat-page">
        <Switch group="categories" current={href} />
        <dl className="facts">{c.facts.map(([Icon, label, value]) => <div key={label}><Icon aria-hidden="true" /><dt>{label}</dt><dd><Th>{value}</Th></dd></div>)}</dl>
        {children}
        {episodes && (
          <section className="clips no-print">
            <h2><Th>คำถามที่พบบ่อย</Th></h2>
            <ul>{episodes.map((ep) => <li key={ep}><a href={fatwas[ep - 1].href} target="_blank" rel="noopener"><CirclePlay aria-hidden="true" /><span><Th>{fatwas[ep - 1].title}</Th></span><span className="sr"> เปิดคลิปในแท็บใหม่</span></a></li>)}</ul>
          </section>
        )}
      </div>
    </main>
  );
}

export function KnowledgePage({ href, title, lead, children }: { href: string; title: string; lead: string; children: ReactNode }) {
  return (
    <main id="main">
      <Hero title={title} lead={lead} src="zakat3d-guide" tone="navy" />
      <div className="wrap zakat-page">
        <Switch group="knowledge" current={href} />
        {children}
        <div className="cta"><Link className="btn" href="/calculator">เลือกประเภทเพื่อคำนวณ<ArrowRight aria-hidden="true" /></Link></div>
      </div>
    </main>
  );
}
