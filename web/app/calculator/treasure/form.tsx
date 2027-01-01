"use client";

import { Caveat, Field, Missing, Print, Select, Step, useForm } from "../parts";
import { show, TREASURE, treasure } from "../zakat";

const RULES = Object.fromEntries(Object.entries(TREASURE).map(([k, v]) => [k, v.label]));
const MESSAGE = {
  incomplete: "กรอกข้อมูลเพื่อคำนวณ",
  below: "ยังไม่ถึงเกณฑ์ตามข้อมูลที่กรอก",
  exempt: "แนวที่เลือกคิดเฉพาะทองและเงิน",
  ask: "แร่ชนิดนี้ต้องให้ผู้รู้พิจารณา",
  due: "ซะกาตตามข้อมูลที่กรอก",
};

export function TreasureForm() {
  const { form, bind } = useForm({ rule: "shafii" });
  const r = treasure(form);
  return (
    <div className="calc">
      <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
        <Step title="สิ่งที่พบหรือขุดได้">
          <div className="fields">
            <Select {...bind("kind")} empty label="เป็นอะไร" options={{ rikaz: "ทรัพย์ฝังดินโบราณ (ริกาซ)", mine: "แร่ที่ขุดจากเหมือง" }} hint="ริกาซคือทรัพย์ที่ฝังไว้ตั้งแต่ก่อนอิสลาม ของหายหรือของที่มีเจ้าของไม่ใช่ริกาซ" />
            <Select {...bind("material")} empty label="ชนิดของทรัพย์" options={{ metal: "ทองหรือเงิน", other: "อย่างอื่น" }} hint="บางมัซฮับคิดเฉพาะทองและเงิน" />
            <Field {...bind("value")} label="มูลค่า (บาท)" hint="ราคาตลาดในวันที่พบหรือขุดได้" />
            <Select {...bind("rule")} label="มัซฮับที่ใช้" options={RULES} hint="ตั้งไว้ที่ชาฟิอีซึ่งแพร่หลายในไทย เปลี่ยนได้" />
            {r.rule.nisab && <Select {...bind("nisab")} empty label="มูลค่าถึงนิศอบไหม" options={{ yes: "ถึงแล้ว", no: "ยังไม่ถึง" }} hint="เทียบกับทอง 85 กรัม หรือเงิน 595 กรัม" />}
          </div>
        </Step>
      </form>
      <section className="result" aria-labelledby="result-title">
        <h2 id="result-title">ผลคำนวณซะกาตสมบัติและแร่</h2>
        <div role="status" className={`verdict ${r.status}`}>
          <p>{MESSAGE[r.status]}</p>
          {r.due !== null && <p className="total">{show(r.due)} บาท</p>}
        </div>
        {r.status === "incomplete" && <Missing items={r.missing} />}
        {r.due !== null && <ul className="dots">
          <li>{show(r.value!)} × {r.rule.rate}% = {show(r.due)} บาท</li>
          <li>แนว{TREASURE[form.rule].label} {r.rule.nisab ? "ต้องถึงนิศอบ" : "ไม่กำหนดนิศอบ"} และไม่ต้องรอครบปี</li>
          {form.kind === "rikaz" && <li>อัตราหนึ่งในห้า: หะดีษบุคอรี 1499</li>}
        </ul>}
        <p className="warn">ให้ผู้รู้ตรวจก่อนว่าสิ่งที่พบเป็นริกาซหรือแร่จริง เพราะอัตราต่างกันมาก</p>
        <Caveat />
        {r.due !== null && <Print />}
      </section>
    </div>
  );
}
