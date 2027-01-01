import { Calculator, HandCoins, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { CopyAccount } from "./client";
import { account, provinces, regions } from "./data";
import { Th } from "./thai";

export const Photo = ({ src, alt, className, sizes, preload }: { src: string; alt: string; className?: string; sizes: string; preload?: boolean }) => (
  <div className={`photo ${className ?? ""}`}><Image src={`/img/${src}.webp`} alt={alt} fill sizes={sizes} preload={preload} /></div>
);

// ขอบคลื่นคั่นส่วน สีคือสีของส่วนถัดไป
export const Wave = ({ color, flip }: { color: string; flip?: boolean }) => (
  <svg className="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" style={{ fill: `var(--${color})`, transform: flip ? "scaleX(-1)" : undefined }}>
    <path d="M0 50C200 5 420 10 660 42s480 45 780-12v61H0Z" />
  </svg>
);

/** hero แบบเดียวกับหน้าแรก: พื้นโค้งสองสี ข้อความฝั่งสีอ่อน ภาพฝั่งสีเข้ม */
export const BlobHero = ({ title, lead, tone, back, aside, compact, children }: { title: string; lead: string; tone: string; back?: ReactNode; aside: ReactNode; compact?: boolean; children?: ReactNode }) => (
  <section className={`hero sub ${tone} ${compact ? "compact" : ""}`}>
    <svg className="blob" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
      <path fill="var(--hero-light)" d="M0 0h700c-40 90 40 170 20 290s-120 210-40 330S160 640 0 560Z" />
      <path fill="var(--sand)" d="M0 600c240 90 470 90 700 50s470-60 740 10v100H0Z" />
      <path fill="var(--cream)" d="M0 680c300 70 560 50 800 30s420-10 640 25v25H0Z" />
    </svg>
    <div className="wrap hero-grid">
      <div className="hero-text">
        {back}
        <h1><Th>{title}</Th></h1>
        <p className="lead"><Th>{lead}</Th></p>
        {children}
      </div>
      {aside}
    </div>
  </section>
);

type Shot = { src: string; alt: string };
export const CollageHero = ({ photos, pills, ...hero }: Omit<ComponentProps<typeof BlobHero>, "aside"> & { photos: [Shot, Shot, Shot]; pills: [value: string, label: string][] }) => (
  <BlobHero {...hero} aside={
    <div className="collage trio">
      {photos.map((p, i) => <Photo key={p.src} {...p} className={"abc"[i]} sizes="(max-width: 860px) 60vw, 400px" preload={i === 0} />)}
      {pills.map(([value, label], i) => <span key={label} className={`pill p${i + 1}`}><b>{value}</b> {label}</span>)}
    </div>
  } />
);

/** hero ภาพบรรยากาศเต็มความกว้าง */
export const SceneHero = ({ title, lead, src, children }: { title: string; lead: string; src: string; children?: ReactNode }) => (
  <section className={"page-hero scene"}>
    <div className="scene-bg"><Image src={`/img/${src}.webp`} alt="" fill sizes="(max-width: 860px) 200vw, 100vw" preload /></div>
    <div className="wrap hero-text"><h1><Th>{title}</Th></h1><p className="lead"><Th>{lead}</Th></p>{children}</div>
    <Wave color="cream" />
  </section>
);

/** แถบไอคอนที่ซ้อนขอบล่างของ hero */
export const Strip = ({ items }: { items: { icon: LucideIcon; title: string; text: string; href?: string }[] }) => (
  <div className="wrap strip-wrap">
    <ul className="strip">
      {items.map(({ icon: Icon, title, text, href }) => {
        const body = <><Icon aria-hidden="true" /><b><Th>{title}</Th></b><span><Th>{text}</Th></span></>;
        return <li key={title}>{href ? <a href={href}>{body}</a> : <div>{body}</div>}</li>;
      })}
    </ul>
  </div>
);

export const Curves = ({ right }: { right?: boolean }) => (
  <svg className={`curves ${right ? "right" : ""}`} viewBox="0 0 160 560" aria-hidden="true"><path pathLength="1" d="M20 0c20 120 110 180 110 300S60 480-10 540" /><path pathLength="1" d="M44 0c16 110 104 180 104 300S70 500-10 566" /></svg>
);

export const FooterPattern = () => <div className="footer-pattern" aria-hidden="true" />;

export const Closing = () => (
  <section className="closing">
    <div className="wrap">
      <div className="closing-card">
        <Image src="/img/scene-dawn.webp" alt="" fill sizes="(max-width: 1240px) 130vw, 1240px" />
        <div>
          <h2><Th>ซะกาตของคุณ เปลี่ยนชีวิตคนได้</Th></h2>
          <p><Th>คำนวณยอดก่อน หรือโอนเข้าบัญชีกองซะกาตได้เลย</Th></p>
          <div className="cta"><Link className="btn orange" href="/pay"><HandCoins aria-hidden="true" />จ่ายซะกาต</Link><Link className="btn light" href="/calculator"><Calculator aria-hidden="true" />คำนวณซะกาต</Link></div>
        </div>
      </div>
    </div>
  </section>
);

export const AccountCard = () => (
  <div className="account">
    <p>{account.bank}</p>
    <p className="number">{account.number}</p>
    <p>ชื่อบัญชี <Th>{account.name}</Th></p>
    <div className="cta"><CopyAccount number={account.number} /></div>
  </div>
);

export const ThailandMap = () => (
  <div className="map" role="img" aria-label="แผนที่ประเทศไทยแบบช่อง แสดง 77 จังหวัดแบ่งตามภาค">
    {provinces.map((p) => <span key={p.name} className={`r-${p.region}`} title={p.name} style={{ gridRow: p.row, gridColumn: p.col }}>{p.abbr}</span>)}
  </div>
);

export const MapLegend = () => (
  <ul className="legend">{Object.entries(regions).map(([k, v]) => <li key={k}><i className={`r-${k}`} />{v}</li>)}</ul>
);

type Video = { src: string; title: string; href: string };
export const VideoItem = ({ src, title, href }: Video) => (
  <li><a href={href} target="_blank" rel="noopener">
    <Photo src={src} alt="" sizes="(max-width: 700px) 45vw, 220px" />
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
    <h3><Th>{title}</Th><span className="sr"> เปิดวิดีโอในแท็บใหม่</span></h3>
  </a></li>
);
export const VideoList = ({ items, className }: { items: Video[]; className: string }) => (
  <ul className={className}>{items.map((v) => <VideoItem key={v.src} {...v} />)}</ul>
);
