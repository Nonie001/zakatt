"use client";

import { Printer } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useId, useState } from "react";
import type { Form } from "./zakat";
import { parse } from "./zakat";

export function useForm(initial: Form) {
  const [form, setForm] = useState<Form>(initial);
  const bind = (name: string) => ({ value: form[name] ?? "", onChange: (value: string) => setForm((f) => ({ ...f, [name]: value })) });
  return { form, bind };
}

type Bound = { value: string; onChange: (value: string) => void; label: string; hint?: string };

/** type "number" ใช้ช่องข้อความ เพราะช่องตัวเลขของเบราว์เซอร์ไม่รับจุลภาคและเลขไทย */
export function Field({ label, hint, value, onChange, type = "number", placeholder }: Bound & { type?: "number" | "text" | "date" | "datetime-local"; placeholder?: string }) {
  const id = useId();
  const bad = type === "number" && value.trim() !== "" && parse(value) === null;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type === "number" ? "text" : type} inputMode={type === "number" ? "decimal" : undefined} autoComplete="off" value={value} placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)} aria-describedby={`${id}-h`} aria-invalid={bad || undefined} />
      <small id={`${id}-h`} className={bad ? "bad" : undefined}>{bad ? "กรอกเป็นตัวเลขตั้งแต่ 0 ขึ้นไป เช่น 12,500.50" : hint}</small>
    </div>
  );
}

export function Select({ label, hint, value, onChange, options, empty }: Bound & { options: Record<string, string>; empty?: boolean }) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={`${id}-h`}>
        {empty && <option value="">เลือกคำตอบ</option>}
        {Object.entries(options).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      <small id={`${id}-h`}>{hint}</small>
    </div>
  );
}

export const Step = ({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) => (
  <fieldset className="step"><legend>{title}</legend>{intro && <p className="muted">{intro}</p>}{children}</fieldset>
);

export const Missing = ({ items }: { items: string[] }) =>
  items.length > 0 && <div className="note-box"><h3>ข้อมูลที่ยังต้องกรอก</h3><ul className="dots">{items.map((m) => <li key={m}>{m}</li>)}</ul></div>;

export const Print = () => (
  <div className="cta no-print"><button type="button" className="btn" onClick={() => window.print()}><Printer aria-hidden="true" />พิมพ์หรือบันทึกเป็น PDF</button><Link className="text-link" href="/calculator/references">ดูแหล่งอ้างอิง</Link></div>
);

export const Caveat = () => (
  <p className="source">ผลนี้คำนวณจากข้อมูลและหลักเกณฑ์ที่คุณเลือก ไม่ใช่คำตัดสินทางศาสนา ควรยืนยันกับผู้รู้ก่อนจ่าย ข้อมูลที่กรอกอยู่ในหน้านี้เท่านั้น ไม่ถูกส่งหรือบันทึก และจะหายเมื่อปิดหรือเปลี่ยนหน้า</p>
);
