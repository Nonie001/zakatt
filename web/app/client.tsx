"use client";

import { HandCoins, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FormEvent, type ReactNode, useRef, useState } from "react";
import { contact, links, posters } from "./data";

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);
  return (
    <header className="header" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link href="/" className="brand">
        <Image src="/img/logo.webp" width={990} height={610} alt="Zakat Sheikhul Islam Thailand หน้าแรก" sizes="140px" loading="eager" />
      </Link>
      <nav id="nav" aria-label="เมนูหลัก" className={open ? "open" : ""} onClick={() => setOpen(false)}>
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={current(href)}>{label}</Link>)}
      </nav>
      <Link className="btn orange" href="/pay" aria-current={current("/pay")}><HandCoins aria-hidden="true" />จ่ายซะกาต</Link>
      <button type="button" className="menu" aria-expanded={open} aria-controls="nav" aria-label="เมนู" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
    </header>
  );
}

export function Rail({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: number) => rail.current?.scrollBy({ left: dir * (rail.current.firstElementChild!.clientWidth + 20) });
  return (
    <>
      <div className="rail-buttons">
        <button type="button" onClick={() => move(-1)} aria-label={`${label}ก่อนหน้า`}><Arrow flip /></button>
        <button type="button" onClick={() => move(1)} aria-label={`${label}ถัดไป`}><Arrow /></button>
      </div>
      <ul className={`rail ${className ?? ""}`} ref={rail} tabIndex={0} aria-label={`${label} เลื่อนซ้ายขวาเพื่อดูเพิ่ม`}>{children}</ul>
    </>
  );
}

export const PosterRail = () => (
  <Rail label="โปสเตอร์">
    {posters.map((p) => (
      <li key={p.src}>
        <Image src={`/img/${p.src}.webp`} width={800} height={1000} alt={p.alt} sizes="(max-width: 700px) 72vw, 300px" />
        <span>{p.title}</span>
      </li>
    ))}
  </Rail>
);

function Arrow({ flip }: { flip?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
}

export function CopyAccount({ number }: { number: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(number.replaceAll("-", ""));
      setStatus("คัดลอกแล้ว");
    } catch {
      setStatus("คัดลอกไม่สำเร็จ กรุณาเลือกเลขบัญชีแล้วคัดลอกเอง");
    }
  }
  return (
    <>
      <button type="button" className="btn orange" onClick={copy}>คัดลอกเลขบัญชี</button>
      <span role="status">{status}</span>
    </>
  );
}

const openMail = (subject: string, body: string) => {
  window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export function ContactForm({ topics }: { topics: string[] }) {
  const [opened, setOpened] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openMail(String(f.get("topic")), [`ชื่อ: ${f.get("name")}`, `เบอร์โทร: ${f.get("phone")}`, "", f.get("message")].join("\r\n"));
    setOpened(true);
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>เรื่องที่ติดต่อ<select name="topic">{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label>ชื่อ-นามสกุล<input name="name" required autoComplete="name" /></label>
      <label>เบอร์โทรที่ติดต่อกลับได้<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ \-]{9,}" title="กรอกเบอร์โทรอย่างน้อย 9 หลัก" /></label>
      <label>ข้อความ<textarea name="message" rows={4} required /></label>
      <button className="btn">เปิดอีเมลพร้อมข้อความนี้</button>
      <p role="status">{opened && `ตรวจอีเมลที่เปิดขึ้นแล้วกดส่ง ถ้าอีเมลไม่เปิด ให้ส่งไปที่ ${contact.email}`}</p>
    </form>
  );
}

// ยังไม่มีระบบหลังบ้าน จึงเปิดอีเมลของผู้ใช้พร้อมข้อมูลแทนการส่งฟอร์ม
export function ReceiptForm() {
  const [opened, setOpened] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `ชื่อในใบเสร็จ: ${f.get("name")}`,
      `เบอร์โทร: ${f.get("phone")}`,
      `จำนวนเงิน: ${f.get("amount")} บาท`,
      `วันที่โอน: ${f.get("date")}`,
      "",
      "แนบสลิปการโอนมาพร้อมอีเมลนี้",
    ].join("\r\n");
    openMail("ขอใบเสร็จซะกาต", body);
    setOpened(true);
  }
  return (
    <form className="form" onSubmit={submit}>
      <label>ชื่อ-นามสกุลที่ต้องการให้ออกใบเสร็จ<input name="name" required autoComplete="name" /></label>
      <label>เบอร์โทร<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+ \-]{9,}" title="กรอกเบอร์โทรอย่างน้อย 9 หลัก" /></label>
      <label>จำนวนเงินที่โอน (บาท)<input name="amount" type="number" inputMode="decimal" min="1" step="0.01" required /></label>
      <label>วันที่โอน<input name="date" type="date" required /></label>
      <button className="btn">เปิดอีเมลขอใบเสร็จ</button>
      <p role="status">{opened && `ตรวจอีเมลที่เปิดขึ้น แนบสลิป แล้วกดส่ง ถ้าอีเมลไม่เปิด ให้ส่งข้อมูลไปที่ ${contact.email}`}</p>
    </form>
  );
}
