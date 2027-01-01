"use client";

import { Th } from "../../thai";
import { Caveat, Field, Missing, Print, Select, Step, useForm } from "../parts";
import { fitrah, show } from "../zakat";

export function FitrahForm() {
  const { form, bind } = useForm({ mode: "food" });
  const r = fitrah(form);
  const unit = form.mode === "money" ? "บาท" : "กิโลกรัม";
  return (
    <div className="calc">
      <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
        <Step title="ข้อมูลการจ่าย">
          <div className="fields">
            <Field {...bind("people")} label="จำนวนคน" hint="ตัวคุณและคนที่คุณมีหน้าที่จ่ายให้ เช่น คู่สมรสและลูก" />
            <Select {...bind("mode")} label="จ่ายเป็น" options={{ food: "อาหารหลัก", money: "เงิน" }} hint="หลักเดิมคืออาหารหลัก การจ่ายเป็นเงินขึ้นกับแนวและประกาศในพื้นที่" />
            <Field {...bind("each")} label={`${form.mode === "money" ? "จำนวนเงิน" : "น้ำหนัก"}ต่อคน (${unit})`} hint={form.mode === "money" ? "ใช้อัตราตามประกาศของปีนี้ในพื้นที่ของคุณ" : "น้ำหนักของ 1 ศออ์ ต่างกันตามชนิดอาหารและแหล่ง เช่น ข้าวสารราว 2.7 กิโลกรัมในแนวทางของมาเลเซีย"} />
            <Field {...bind("source")} type="text" label="ประกาศหรือแนวทางที่ใช้" hint="เช่น ประกาศของคณะกรรมการอิสลามประจำจังหวัด พร้อมปี" />
          </div>
        </Step>
      </form>
      <section className="result" aria-labelledby="result-title">
        <h2 id="result-title">ผลคำนวณซะกาตฟิตเราะฮ์</h2>
        <div role="status" className={`verdict ${r.total ? "due" : "incomplete"}`}>
          <p>{r.total ? "ซะกาตฟิตเราะฮ์ตามข้อมูลที่กรอก" : "กรอกข้อมูลเพื่อคำนวณ"}</p>
          {r.total && <p className="total">{show(r.total)} {unit}</p>}
        </div>
        {r.total ? <ul className="dots"><li>{form.people} คน × {form.each} {unit} = {show(r.total)} {unit}</li><li>แนวทางที่ใช้: {form.source}</li></ul> : <Missing items={r.missing} />}
        <div className="note-box"><h3>กำหนดเวลา</h3><p><Th>จ่ายก่อนละหมาดอีดิลฟิตรี ตามหะดีษบุคอรี 1503 ถ้าจ่ายหลังละหมาด หะดีษอบูดาวูด 1609 ถือเป็นทานทั่วไป ควรจ่ายล่วงหน้าให้ผู้รับได้ใช้ทันวันอีด</Th></p></div>
        <Caveat />
        {r.total && <Print />}
      </section>
    </div>
  );
}
