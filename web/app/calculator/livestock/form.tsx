"use client";

import Link from "next/link";
import { Caveat, Field, Print, Select, Step, useForm } from "../parts";
import { BANDS, livestock } from "../zakat";

const SPECIES: Record<string, string> = { sheep: "แพะหรือแกะ", cattle: "วัวหรือควาย", camel: "อูฐ" };

export function LivestockForm() {
  const { form, bind } = useForm({ species: "sheep" });
  const text = (form.count ?? "").trim();
  const count = /^\d{1,7}$/.test(text) ? Number(text) : null;
  const ready = form.purpose === "herd" && form.haul && count !== null;
  const r = livestock(form.species, count ?? 0);
  return (
    <div className="calc">
      <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
        <Step title="ข้อมูลฝูงสัตว์">
          <div className="fields">
            <Select {...bind("species")} label="ชนิดสัตว์" options={SPECIES} hint="แพะนับรวมกับแกะ วัวนับรวมกับควาย คำนวณทีละชนิด" />
            <Select {...bind("purpose")} empty label="ถือไว้เพื่ออะไร" options={{ herd: "เลี้ยงเข้าเงื่อนไขซะกาตปศุสัตว์", fed: "เลี้ยงด้วยอาหารที่ซื้อหรือใช้งาน", trade: "ซื้อไว้ขายเป็นสินค้า" }} hint="เงื่อนไขทั่วไปคือปล่อยหากินในทุ่งเป็นหลัก แต่ละแนวกำหนดต่างกัน" />
            <Field {...bind("count")} label="จำนวนตัว" hint="จำนวนเต็มในวันครบกำหนด เช่น 45" />
            <Select {...bind("haul")} empty label="ครบหนึ่งปีจันทรคติหรือยัง" options={{ yes: "ครบแล้ว", no: "ยังไม่ครบ" }} hint="ลูกสัตว์ที่เกิดระหว่างปีมีวิธีนับเฉพาะ ควรถามผู้รู้" />
          </div>
        </Step>
      </form>
      <section className="result" aria-labelledby="result-title">
        <h2 id="result-title">เกณฑ์ซะกาตปศุสัตว์</h2>
        <div role="status" className={`verdict ${ready && r.reached && form.haul === "yes" ? "due" : "incomplete"}`}>
          {form.purpose === "trade" ? <p>สัตว์ที่ซื้อไว้ขายคำนวณแบบสินค้าในหน้าธุรกิจ</p>
            : form.purpose === "fed" ? <p>หลายแนวไม่คิดเป็นซะกาตปศุสัตว์ ควรถามผู้รู้ก่อน</p>
            : !ready ? <p>กรอกข้อมูลให้ครบ{text && count === null ? " จำนวนตัวต้องเป็นเลขจำนวนเต็ม" : ""}</p>
            : form.haul === "no" || !r.reached ? <p>ยังไม่ถึงเกณฑ์ตามข้อมูลที่กรอก</p>
            : <><p>{SPECIES[form.species]} {count} ตัว ตรงกับเกณฑ์</p><p className="total small">{r.due}</p></>}
        </div>
        {form.purpose === "trade" && <Link className="text-link" href="/calculator/business">ไปหน้าธุรกิจ</Link>}
        {ready && r.reached && form.haul === "yes" && <p className="warn">ยังไม่ใช่ยอดที่ต้องส่งมอบ ให้ผู้รู้ตรวจอายุ เพศ และคุณภาพสัตว์ก่อน{form.species === "camel" && count! > 120 ? " จำนวนนี้ต้องให้ผู้รู้จัดชุด 40 และ 50" : ""}</p>}
        <table className="bands">
          <caption>ตารางของ{SPECIES[form.species]}</caption>
          <thead><tr><th scope="col">จำนวนตัว</th><th scope="col">เกณฑ์</th></tr></thead>
          <tbody>{BANDS[form.species].map(([from, to, due], i) => <tr key={from} className={count && r.index === i ? "on" : undefined}><td>{to ? `${from}–${to}` : `${from} ขึ้นไป`}</td><td>{due}</td></tr>)}</tbody>
        </table>
        <p className="source">{form.species === "cattle" ? "ที่มา: หะดีษอบูดาวูด 1576 และติรมิซี 623 คำแปลแต่ละฉบับให้อายุสัตว์ต่างกัน และบางแนวคิดช่วง 41–59 ตัวต่างจากตารางนี้" : "ที่มา: หะดีษบุคอรี 1454"}</p>
        <Caveat />
        {ready && <Print />}
      </section>
    </div>
  );
}
