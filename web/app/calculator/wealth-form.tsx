"use client";

import { ArrowLeft, ArrowRight, Banknote, Bitcoin, ChartLine, Check, Coins, HandCoins, type LucideIcon, ReceiptText, Store, Wallet } from "lucide-react";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { Caveat, Field, Missing, Print, Select, Step, useForm } from "./parts";
import { DEFAULTS, hijri, keepChosen, type Line, METAL, NISAB, purePerGram, type Row, RULES, show, thaiDate, UNIT, wealth } from "./zakat";

const labels = (o: Record<string, { label: string }>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.label]));
const newMetal = (): Row => ({ kind: "gold", use: "save", weight: "", unit: "bar", method: "pure", purity: "", price: "" });
const newCurrency = (): Row => ({ code: "", amount: "", rate: "" });
const MESSAGE = { empty: "กรอกทรัพย์สินเพื่อเริ่มคำนวณ", incomplete: "ข้อมูลยังไม่พอสำหรับคำนวณซะกาต", below: "ยังไม่ถึงเกณฑ์ตามข้อมูลที่กรอก", due: "ซะกาตตามข้อมูลที่กรอก" };

const KINDS: [id: string, icon: LucideIcon, label: string][] = [
  ["cash", Wallet, "เงินสดและเงินฝาก"],
  ["metal", Coins, "ทองและเงิน"],
  ["invest", ChartLine, "หุ้น กองทุน เงินเกษียณ"],
  ["crypto", Bitcoin, "คริปโท"],
  ["income", Banknote, "รายได้และเงินเดือน"],
  ["business", Store, "ธุรกิจและสินค้า"],
  ["lent", HandCoins, "เงินที่ผู้อื่นค้างจ่าย"],
  ["debt", ReceiptText, "หนี้สินของคุณ"],
];
const STEPS = ["กรอกยอด", "วันและราคา", "ผลคำนวณ"];
const LAST = STEPS.length - 1;

const Group = ({ id, children }: { id: string; children: ReactNode }) => {
  const [, Icon, label] = KINDS.find(([k]) => k === id)!;
  return <fieldset className="kind"><legend><Icon aria-hidden="true" />{label}</legend>{children}</fieldset>;
};

const Lines = ({ title, lines }: { title: string; lines: Line[] }) => lines.length > 0 && (
  <>
    <h3>{title}</h3>
    <ul className="lines">{lines.map((l, i) => <li key={i}><span>{l.label}<small>{l.note}</small></span><b>{show(l.amount)}</b></li>)}</ul>
  </>
);

/** start คือรายการที่เปิดไว้ให้ตามหมวดที่เข้ามา รายการอื่นเพิ่มได้ เพราะนิศอบดูจากทรัพย์สินรวมทั้งหมด */
export function WealthForm({ start }: { start: string }) {
  const { form: raw, bind } = useForm(DEFAULTS);
  const [allMetals, setMetals] = useState<Row[]>([newMetal()]);
  const [allFx, setFx] = useState<Row[]>([]);
  const [chosen, setChosen] = useState([start]);
  const [step, setStep] = useState(0);
  const kinds = [...KINDS].sort(([a], [b]) => Number(b === start) - Number(a === start));
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const has = (id: string) => chosen.includes(id);
  const form = keepChosen(raw, chosen);
  const metals = has("metal") ? allMetals : [];
  const fx = has("cash") ? allFx : [];
  const r = wealth(form, metals, fx);
  const ready = chosen.some((k) => k !== "debt");
  const needs = (kind: string) => form.metal === kind || metals.some((m) => m.kind === kind && m.method === "pure");

  const edit = (set: typeof setFx, i: number) => (k: string, row: Row) => ({ value: row[k], onChange: (v: string) => set((rows) => rows.map((x, j) => (j === i ? { ...x, [k]: v } : x))) });
  const isDefault = (k: string) => (form[k] === DEFAULTS[k] ? " (ค่าตั้งต้น)" : "");
  const when = form.priceDate ? `${thaiDate(form.priceDate.slice(0, 10))} เวลา ${form.priceDate.slice(11)} น.` : "ยังไม่ระบุ";

  const go = (to: number) => { moved.current = true; setStep(to); };
  useEffect(() => {
    if (!moved.current) return;
    top.current?.scrollIntoView();
    top.current?.focus({ preventScroll: true });
  }, [step]);

  return (
    <div className="wizard" ref={top} tabIndex={-1} role="group" aria-label={`ขั้นที่ ${step + 1} จาก ${STEPS.length} ${STEPS[step]}`}>
      <ol className="wizard-steps no-print">
        {STEPS.map((label, i) => (
          <li key={label} className={i < step ? "done" : undefined}>
            <button type="button" onClick={() => go(i)} disabled={i > 0 && !ready} aria-current={i === step ? "step" : undefined}><i>{i < step ? <Check aria-hidden="true" /> : i + 1}</i>{label}</button>
          </li>
        ))}
      </ol>

      <form className="wizard-body" onSubmit={(e) => e.preventDefault()}>
        {step === 0 && <>
          <Step title="คุณมีอะไรบ้าง" intro="แตะเพื่อเพิ่ม ระบบรวมทุกอย่างแล้วเทียบเกณฑ์ครั้งเดียว">
            <div className="chips">
              {kinds.map(([id, Icon, label]) => (
                <label className="chip" key={id}>
                  <input type="checkbox" checked={has(id)} onChange={() => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))} />
                  <Icon aria-hidden="true" />{label}
                </label>
              ))}
            </div>
          </Step>
          {has("income") && <Group id="income">
            <div className="fields one"><Field {...bind("income")} label="รายได้ที่ยังเหลือเก็บ (บาท)" hint="เงินเดือน ค่าจ้าง โบนัส เฉพาะส่วนที่ยังเหลือในวันประเมิน ถ้าอยู่ในยอดบัญชีที่กรอกแล้ว ไม่ต้องกรอกซ้ำ" /></div>
          </Group>}
          {has("cash") && <Group id="cash">
            <div className="fields">
              <Field {...bind("cash")} label="เงินสด (บาท)" hint="รวมค่าเช่าที่ได้รับแล้วและยังเหลืออยู่ เช่น 20,000" />
              <Field {...bind("bank")} label="เงินในบัญชีและเงินออม (บาท)" hint="ยอดคงเหลือทุกบัญชี ไม่รวมดอกเบี้ยซึ่งต้องพิจารณาแยก" />
              <Field {...bind("wallet")} label="กระเป๋าเงินดิจิทัล (บาท)" hint="เฉพาะยอดที่เป็นเงิน ไม่ใช่แต้มสะสม" />
            </div>
            {fx.map((c, i) => {
              const b = edit(setFx, i);
              return (
                <div className="row" key={i} role="group" aria-label={`เงินตราต่างประเทศรายการที่ ${i + 1}`}>
                  <div className="fields">
                    <Field {...b("code", c)} type="text" label="สกุลเงิน" placeholder="USD" hint="ชื่อย่อของสกุลเงิน" />
                    <Field {...b("amount", c)} label="จำนวนเงิน" hint="ในสกุลเงินนั้น" />
                    <Field {...b("rate", c)} label="1 หน่วยเท่ากับกี่บาท" hint="อัตรา ณ วันประเมิน" />
                  </div>
                  <button type="button" className="remove" onClick={() => setFx((x) => x.filter((_, j) => j !== i))}>ลบรายการนี้</button>
                </div>
              );
            })}
            {fx.length > 0 && <div className="fields"><Field {...bind("fxDate")} type="date" label="วันที่ของอัตราแลกเปลี่ยน" hint="ควรเป็นวันประเมิน" /><Field {...bind("fxSource")} type="text" label="แหล่งอัตราแลกเปลี่ยน" hint="เช่น ธนาคารแห่งประเทศไทย" /></div>}
            <button type="button" className="add" onClick={() => setFx((x) => [...x, newCurrency()])}>เพิ่มเงินตราต่างประเทศ</button>
          </Group>}
          {has("metal") && <Group id="metal">
            <p className="muted">ชั่งเฉพาะโลหะ ไม่รวมอัญมณีและค่ากำเหน็จ</p>
            {metals.map((m, i) => {
              const b = edit(setMetals, i);
              return (
                <div className="row" key={i} role="group" aria-label={`โลหะรายการที่ ${i + 1}`}>
                  <div className="fields">
                    <Select {...b("kind", m)} label="โลหะ" options={METAL} hint="แยกทองกับเงินคนละรายการ" />
                    <Select {...b("use", m)} label="ถือไว้เพื่อ" options={{ save: "เก็บออมหรือขาย", worn: "เครื่องประดับที่ใช้จริง" }} hint="ผลขึ้นกับแนวเครื่องประดับในหัวข้อแนววินิจฉัย" />
                    <Field {...b("weight", m)} label="น้ำหนัก" hint="เช่น 2 หรือ 15.16" />
                    <Select {...b("unit", m)} label="หน่วยน้ำหนัก" options={labels(UNIT)} hint="ถ้าเป็นเงินให้ใช้กรัม" />
                    <Select {...b("method", m)} label="วิธีประเมิน" options={{ pure: "ความบริสุทธิ์ × ราคาโลหะบริสุทธิ์", buyback: "ราคารับซื้อคืนของชนิดนี้" }} hint="ราคารับซื้อคืนคิดความบริสุทธิ์ไว้แล้ว" />
                    {m.method === "pure"
                      ? <Field {...b("purity", m)} label="ความบริสุทธิ์ (%)" hint="ทองไทยทั่วไป 96.5 ทอง 18K คือ 75" />
                      : <Field {...b("price", m)} label="ราคารับซื้อคืนต่อหน่วย (บาท)" hint={`ต่อ 1 ${UNIT[m.unit].label}`} />}
                  </div>
                  <button type="button" className="remove" onClick={() => setMetals((x) => x.filter((_, j) => j !== i))}>ลบรายการนี้</button>
                </div>
              );
            })}
            <button type="button" className="add" onClick={() => setMetals((x) => [...x, newMetal()])}>เพิ่มทองหรือเงิน</button>
          </Group>}
          {has("business") && <Group id="business">
            <div className="fields">
              <Field {...bind("stockGoods")} label="สินค้าคงคลังเพื่อขาย (บาท)" hint="มูลค่าขายตามตลาดในวันประเมิน ไม่ใช่กำไรหรือราคาทุน" />
              <Field {...bind("bizCash")} label="เงินสดของกิจการ (บาท)" hint="เฉพาะที่ยังไม่ได้กรอกในเงินส่วนตัว" />
              <Field {...bind("bizDue")} label="ลูกหนี้การค้าที่คาดว่าจะเก็บได้ (บาท)" hint="หุ้นส่วนกรอกเฉพาะสัดส่วนของตน" />
              <Field {...bind("property")} label="อสังหาริมทรัพย์ที่ซื้อไว้ขาย (บาท)" hint="มูลค่าตลาด ไม่รวมบ้านที่อยู่และตัวทรัพย์ที่ให้เช่า" />
            </div>
          </Group>}
          {has("invest") && <Group id="invest">
            <div className="fields">
              <Field {...bind("sharesTrade")} label="ถือเพื่อซื้อขาย (บาท)" hint="มูลค่าตลาดในวันประเมิน" />
              <Field {...bind("sharesLong")} label="ถือระยะยาวเพื่อผลตอบแทน (บาท)" hint="มูลค่าส่วนที่ถือ ถ้ากิจการจ่ายซะกาตแทนแล้วให้ถามผู้รู้ก่อนกรอก" />
              <Field {...bind("sharesPct")} label="สัดส่วนทรัพย์สินที่เข้าเกณฑ์ (%)" hint="เงินสด ลูกหนี้ และสินค้าของกิจการ เทียบกับมูลค่ากิจการที่ใช้ประเมิน" />
              <Field {...bind("sharesSource")} type="text" label="แหล่งข้อมูลของสัดส่วน" hint="เช่น งบการเงินปีล่าสุด ถ้าไม่มีข้อมูล ระบบจะไม่แสดงยอดซะกาต" />
              <Field {...bind("pension")} label="เงินบำนาญหรือกองทุนเกษียณ (บาท)" hint="เฉพาะส่วนที่เป็นกรรมสิทธิ์ของคุณแล้ว" />
              <Field {...bind("pensionType")} type="text" label="ชนิดกองทุน" hint="เช่น กองทุนสำรองเลี้ยงชีพ กบข. RMF" />
              <Select {...bind("pensionAccess")} empty label="ถอนเงินส่วนนี้ได้ไหม" options={{ yes: "ถอนได้", no: "ยังถอนไม่ได้" }} hint="ถ้ายังถอนไม่ได้ จะแสดงแยกไว้และไม่รวม" />
              <Field {...bind("pensionPct")} label="สัดส่วนที่เข้าเกณฑ์ของกองทุน (%)" hint="ตามนโยบายลงทุนและแนวที่ใช้" />
            </div>
          </Group>}
          {has("crypto") && <Group id="crypto">
            <div className="fields">
              <Field {...bind("coins")} label="เหรียญที่เป็นเงินหรือถือไว้ขาย (บาท)" hint="มูลค่าตลาดในวันประเมิน" />
              <Field {...bind("tokens")} label="โทเคนประเภทอื่น (บาท)" hint="เช่น โทเคนที่ให้สิทธิหรืออ้างอิงทรัพย์สิน" />
              <Select {...bind("tokensOk")} empty label="ตรวจประเภทของโทเคนแล้วหรือยัง" options={{ yes: "ตรวจแล้ว เข้าเกณฑ์ตามแนวที่ใช้", no: "ยังไม่แน่ใจ" }} hint="ถ้ายังไม่แน่ใจ จะไม่นำมารวม" />
            </div>
          </Group>}
          {has("lent") && <Group id="lent">
            <div className="fields">
              <Field {...bind("lent")} label="ยอดที่คาดว่าจะได้คืน (บาท)" hint="ผู้ยืมยอมรับหนี้และจ่ายคืนได้ เช่น 20,000" />
              <Field {...bind("lentDoubt")} label="ยอดที่ไม่แน่นอน (บาท)" hint="ยังไม่นำมารวม เมื่อได้คืน บางแนวให้จ่ายหนึ่งปี บางแนวให้จ่ายย้อนหลัง" />
            </div>
          </Group>}
          {has("debt") && <Group id="debt">
            <p className="muted">กรอกเฉพาะเงินต้น ไม่ต้องกรอกค่าใช้จ่ายที่ยังไม่เกิดขึ้น</p>
            <div className="fields">
              <Field {...bind("debtDue")} label="ถึงกำหนดจ่ายแล้ว (บาท)" hint="เงินต้นที่ครบกำหนดในวันประเมินและยังไม่ได้จ่าย" />
              <Field {...bind("debtYear")} label="งวดใน 12 เดือนข้างหน้า (บาท)" hint="เฉพาะเงินต้นของงวดที่กำลังจะถึง" />
              <Field {...bind("debtLong")} label="หนี้ระยะยาวส่วนที่เหลือ (บาท)" hint="เช่น เงินต้นกู้บ้านหลังหักสองช่องแรก ไม่หักให้อัตโนมัติ" />
              <Field {...bind("interest")} label="ดอกเบี้ย (บาท)" hint="แสดงแยกและไม่หัก ต้องพิจารณาตามแนวที่ใช้" />
            </div>
          </Group>}
          {chosen.length > 0 && <p className="source">คำนวณทีละคนตามที่เป็นเจ้าของจริง ไม่ต้องรวมบ้านที่อยู่ รถ และของใช้ส่วนตัว</p>}
        </>}

        {step === 1 && <>
          <Step title="วันครบกำหนด">
            <div className="fields">
              <Field {...bind("date")} type="date" label="วันครบกำหนดซะกาต" hint={form.date ? `ตรงกับ ${hijri(form.date)} ตามปฏิทินอุมมุลกุรอ อาจต่างจากประกาศดูดวงจันทร์ในไทย` : "วันที่ใช้ประเมินยอดและราคาทั้งหมด"} />
              <Select {...bind("haul")} empty label="ถือครองถึงนิศอบครบหนึ่งปีจันทรคติหรือยัง" options={{ yes: "ครบแล้ว", no: "ยังไม่ครบ", date: "คำนวณจากวันที่เริ่มถึงนิศอบ" }} hint="ปีจันทรคติมีราว 354 วัน" />
              {form.haul === "date" && <Field {...bind("start")} type="date" label="วันที่เริ่มถึงนิศอบ" hint={form.start ? `ตรงกับ ${hijri(form.start)}` : "วันแรกที่ทรัพย์สินสุทธิถึงเกณฑ์"} />}
              {(form.haul === "yes" || form.haul === "date") && <Select {...bind("dipped")} empty label="ระหว่างปีเคยต่ำกว่านิศอบไหม" options={{ no: "ไม่เคย", yes: "เคยต่ำกว่า แต่ไม่เหลือศูนย์", zero: "เคยเหลือศูนย์" }} hint="คำตอบนี้มีผลตามแนวเฮาล์ที่เลือกในหัวข้อแนววินิจฉัย" />}
            </div>
          </Step>
          <Step title="ราคาโลหะของวันนั้น" intro="ใช้เทียบว่าทรัพย์สินถึงนิศอบหรือยัง เว็บไซต์นี้ไม่ตั้งราคาไว้ให้">
            <div className="fields">
              {needs("gold") && <Field {...bind("goldPrice")} label={form.goldUnit === "gram" ? "ราคาทองบริสุทธิ์ต่อกรัม (บาท)" : "ราคาทองแท่ง 96.5% ต่อบาททอง (บาท)"} hint={purePerGram(form, "gold") ? `เท่ากับทองบริสุทธิ์ ${show(purePerGram(form, "gold"))} บาทต่อกรัม` : "ดูได้จากประกาศของสมาคมค้าทองคำ ใช้ราคารับซื้อหรือขายออกตามแนวที่ใช้"} />}
              {(needs("silver") || form.silverPrice) && <Field {...bind("silverPrice")} label="ราคาเงินบริสุทธิ์ต่อกรัม (บาท)" hint="จำเป็นเมื่อใช้นิศอบเงิน หรือมีเงินที่ประเมินจากความบริสุทธิ์" />}
              <Field {...bind("priceDate")} type="datetime-local" label="วันและเวลาของราคา" hint="ควรเป็นวันเดียวกับวันประเมิน" />
              <Field {...bind("priceSource")} type="text" label="แหล่งราคา" placeholder="เช่น สมาคมค้าทองคำ ราคารับซื้อ" hint="จะแสดงในสรุปผล" />
            </div>
            <details>
              <summary>ปรับเกณฑ์นิศอบ</summary>
              <div className="fields">
                <Select {...bind("metal")} label="ใช้นิศอบของ" options={{ gold: "ทอง", silver: "เงิน" }} hint="ค่าตั้งต้นคือทอง เพราะหลายหน่วยงานใช้เทียบเงินสดในปัจจุบัน นิศอบเงินมักต่ำกว่า จึงถึงเกณฑ์ง่ายกว่า" />
                <Select {...bind("weights")} label="น้ำหนักนิศอบ" options={labels(NISAB)} hint={NISAB[form.weights].source} />
                <Select {...bind("goldUnit")} label="รูปแบบราคาทอง" options={{ bar965: "ทองแท่ง 96.5% ต่อบาททอง", gram: "ทองบริสุทธิ์ต่อกรัม" }} hint="ราคาประกาศในไทยเป็นแบบแรก ระบบจะแปลงเป็นทองบริสุทธิ์ต่อกรัมให้" />
              </div>
            </details>
          </Step>
          <details>
            <summary>แนววินิจฉัย ตั้งไว้ตามมัซฮับชาฟิอี</summary>
            <p className="muted">ใช้แนวนี้อยู่แล้วก็ข้ามได้ เป็นเพียงวิธีคำนวณ ไม่ใช่คำตัดสินสำหรับทุกกรณี</p>
            <div className="fields one">
              <Select {...bind("jewelry")} label="เครื่องประดับทองและเงินที่ใช้ส่วนตัว" options={RULES.jewelry} hint="ชาฟิอี มาลิกี และฮัมบะลีโดยทั่วไปไม่รวมส่วนที่ใช้จริงตามปกติ ส่วนฮะนะฟีรวมทั้งหมด" />
              <Select {...bind("debtRule")} label="การหักหนี้" options={RULES.debtRule} hint="ทัศนะหลักของชาฟิอีคือหนี้ไม่ลดซะกาต มัซฮับอื่นให้หักได้ในขอบเขตต่างกัน" />
              <Select {...bind("haulRule")} label="เมื่อทรัพย์สินต่ำกว่านิศอบระหว่างปี" options={RULES.haulRule} hint="ชาฟิอีและฮัมบะลีให้เริ่มนับใหม่ ฮะนะฟีดูต้นปีและปลายปี" />
            </div>
          </details>
        </>}
      </form>

      {step === LAST && (
          <section className="result full" aria-labelledby="result-title">
            <h2 id="result-title">ผลคำนวณซะกาตทรัพย์สิน</h2>
            <div role="status" className={`verdict ${r.status}`}>
              <p>{MESSAGE[r.status]}</p>
              {r.zakat !== null && <p className="total">{show(r.zakat)} บาท</p>}
            </div>
            {r.haul === false && r.status === "below" && <p>{form.haul === "no" || form.haul === "date" && form.dipped !== "yes" && form.dipped !== "zero" ? "ยังไม่ครบเฮาล์" : "การนับเฮาล์เริ่มใหม่เพราะทรัพย์สินเคยต่ำกว่านิศอบระหว่างปี"}</p>}
            {r.warnings.map((w) => <p className="warn" key={w}>{w}</p>)}
            {r.status !== "empty" && <>
              {r.status !== "below" && <Missing items={r.missing} />}
              <div className="result-cols">
                <div>
                  <Lines title="ทรัพย์สินที่นำมารวม" lines={r.included} />
                  <Lines title="หนี้ที่หัก" lines={r.deducted} />
                  <Lines title="กรอกไว้แต่ไม่รวม" lines={r.excluded} />
                  <Lines title="กรอกไว้แต่ไม่หัก" lines={r.kept} />
                </div>
                <div>
                  <h3>สูตรทีละขั้น</h3>
                  <ol className="formula">
                    <li>ทรัพย์สินที่เข้าเกณฑ์รวม <b>{show(r.gross)}</b> บาท</li>
                    <li>ทรัพย์สินสุทธิ = {show(r.gross)} − {show(r.debt)} = <b>{show(r.net)}</b> บาท (ไม่ต่ำกว่า 0)</li>
                    <li>นิศอบ = {NISAB[form.weights][form.metal as "gold"]} กรัม × {r.price ? show(r.price, 4) : "?"} = <b>{r.price ? show(r.nisab) : "ยังไม่ทราบ"}</b> บาท</li>
                    <li>{r.zakat !== null ? <>สุทธิไม่น้อยกว่านิศอบ ซะกาต = {show(r.net)} × 2.5% = <b>{show(r.zakat)}</b> บาท</> : "ถ้าครบเฮาล์และสุทธิไม่น้อยกว่านิศอบ ซะกาต = ทรัพย์สินสุทธิทั้งหมด × 2.5%"}</li>
                  </ol>
                  <h3>หลักเกณฑ์ที่ใช้</h3>
                  <ul className="dots">
                    <li>วันประเมิน: {form.date ? `${thaiDate(form.date)} (${hijri(form.date)})` : "ยังไม่ระบุ"}</li>
                    <li>นิศอบ{METAL[form.metal]} ชุด{NISAB[form.weights].label} {NISAB[form.weights].source}</li>
                    <li>ราคา: {[["gold", "goldPrice"], ["silver", "silverPrice"]].filter(([, k]) => form[k]).map(([m]) => `${METAL[m]}บริสุทธิ์ ${show(purePerGram(form, m), 4)} บาทต่อกรัม`).join(", ") || "ยังไม่ระบุ"} วันที่ {when} แหล่ง {form.priceSource || "ยังไม่ระบุ"}</li>
                    {fx.length > 0 && <li>อัตราแลกเปลี่ยน: วันที่ {form.fxDate ? thaiDate(form.fxDate) : "ยังไม่ระบุ"} แหล่ง {form.fxSource || "ยังไม่ระบุ"}</li>}
                    <li>เครื่องประดับ: {RULES.jewelry[form.jewelry]}{isDefault("jewelry")}</li>
                    <li>หนี้: {RULES.debtRule[form.debtRule]}{isDefault("debtRule")}</li>
                    <li>เฮาล์: {RULES.haulRule[form.haulRule]}{isDefault("haulRule")}</li>
                    <li>อัตรา 2.5%: หะดีษบุคอรี 1454 และอบูดาวูด 1573</li>
                  </ul>
                  <p className="source">คำนวณด้วยทศนิยม 12 ตำแหน่ง แล้วปัดเป็น 2 ตำแหน่งเฉพาะตอนแสดงผล เศษตั้งแต่ครึ่งสตางค์ปัดขึ้น</p>
                </div>
              </div>
            </>}
            <Caveat />
            {r.status !== "empty" && <Print />}
            {r.status === "due" && <Link className="text-link no-print" href="/pay">ไปหน้าจ่ายซะกาต</Link>}
          </section>
      )}

      <div className="wizard-nav no-print">
        {step > 0 && <button type="button" className="btn ghost" onClick={() => go(step - 1)}><ArrowLeft aria-hidden="true" />ย้อนกลับ</button>}
        {ready && step < LAST && <p>รวมที่เข้าเกณฑ์ตอนนี้ <b>{show(r.gross)}</b> บาท</p>}
        {step === 0 && !ready && <p>เลือกอย่างน้อยหนึ่งอย่างเพื่อไปต่อ</p>}
        {step < LAST && <button type="button" className="btn" disabled={!ready} onClick={() => go(step + 1)}>{step === LAST - 1 ? "ดูผลคำนวณ" : "ถัดไป"}<ArrowRight aria-hidden="true" /></button>}
      </div>
    </div>
  );
}
