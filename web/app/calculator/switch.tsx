"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Th } from "../thai";
import { categories, knowledge } from "./categories";

/** แถบสลับหน้า บนจอแคบเลื่อนแนวนอนได้ จึงเลื่อนให้เห็นหน้าปัจจุบันเสมอ */
export function Switch({ group, current }: { group: "categories" | "knowledge"; current: string }) {
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    const on = nav.current?.querySelector<HTMLElement>("[aria-current]");
    if (nav.current && on) nav.current.scrollLeft = on.offsetLeft - (nav.current.clientWidth - on.offsetWidth) / 2;
  }, [current]);
  const items = group === "categories" ? categories.map((c) => [c.href, c.title, c.icon] as const) : knowledge;
  return (
    <nav className="switch no-print" ref={nav} aria-label={group === "categories" ? "ซะกาต 7 ประเภท" : "ความรู้เรื่องซะกาต"}>
      {items.map(([href, label, Icon]) => <Link key={href} href={href} aria-current={href === current ? "page" : undefined}><Icon aria-hidden="true" /><span><Th>{label}</Th></span></Link>)}
    </nav>
  );
}
