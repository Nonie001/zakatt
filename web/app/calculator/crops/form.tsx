"use client";

import { Caveat, Field, Missing, Print, Select, Step, useForm } from "../parts";
import { crops, show, thaiDate } from "../zakat";

export function CropsForm() {
  const { form, bind } = useForm({});
  const r = crops(form);
  return (
    <div className="calc">
      <form className="calc-form" onSubmit={(e) => e.preventDefault()}>
        <Step title="1. ผลผลิต">
          <div className="fields">
            <Field {...bind("crop")} type="text" label="ชนิดผลผลิต" hint="เช่น ข้าวเปลือก อินทผลัม แยกคำนวณทีละชนิด" />
            <Select {...bind("eligible")} empty label="ผลผลิตนี้เข้าเกณฑ์ไหม" options={{ yes: "เข้าเกณฑ์ตามแนวที่ใช้", no: "ไม่เข้าเกณฑ์ตามแนวที่ใช้" }} hint="บางแนวจำกัดเฉพาะอาหารหลักที่เก็บรักษาได้ บางแนวรวมพืชอื่น ถ้าไม่แน่ใจให้ถามผู้รู้" />
            <Field {...bind("harvest")} type="date" label="วันที่เก็บเกี่ยว" hint="คำนวณเมื่อเก็บเกี่ยว ไม่ต้องรอครบหนึ่งปี" />
            <Field {...bind("kg")} label="น้ำหนักหลังเตรียม (กิโลกรัม)" hint="เช่น หลังตาก นวด หรือทำความสะอาด ตามสภาพที่แนวที่ใช้กำหนด" />
          </div>
        </Step>
        <Step title="2. เกณฑ์ 5 วะสัก" intro="1 วะสักคือ 60 ศออ์ น้ำหนักเป็นกิโลกรัมต่างกันตามชนิดผลผลิตและขนาดศออ์ แหล่งต่าง ๆ จึงให้ตัวเลขไม่เท่ากัน เช่น ราว 612 หรือ 653 กิโลกรัม">
          <div className="fields">
            <Field {...bind("nisabKg")} label="5 วะสักเท่ากับ (กิโลกรัม)" hint="ใช้ตัวเลขของผลผลิตชนิดนี้ตามผู้รู้หรือหน่วยงานที่คุณยึด" />
            <Field {...bind("nisabSource")} type="text" label="แหล่งของตัวเลขนี้" hint="เช่น คณะกรรมการอิสลามประจำจังหวัด" />
          </div>
        </Step>
        <Step title="3. วิธีให้น้ำ">
          <div className="fields">
            <Select {...bind("water")} empty label="น้ำที่ใช้เป็นหลัก" options={{ rain: "น้ำฝนหรือแหล่งน้ำธรรมชาติ (10%)", paid: "มีต้นทุนให้น้ำ (5%)", mixed: "ใช้ทั้งสองวิธี" }} hint="เช่น สูบน้ำด้วยเครื่องถือเป็นการให้น้ำที่มีต้นทุน" />
            {form.water === "mixed" && <>
              <Field {...bind("mixRate")} label="อัตราที่ใช้ (%)" hint="ระหว่าง 5 ถึง 10 ตามสัดส่วนที่แนวของคุณกำหนด ไม่มีค่าเดียวสำหรับทุกกรณี" />
              <Field {...bind("mixSource")} type="text" label="หลักเกณฑ์ของอัตรานี้" hint="เช่น ชื่อผู้รู้ หรือวิธีแบ่งสัดส่วน" />
            </>}
            <Field {...bind("price")} label="ราคาต่อกิโลกรัม (บาท) ไม่บังคับ" hint="ใช้เทียบเป็นเงินเท่านั้น การจ่ายเป็นเงินแทนผลผลิตมีความเห็นต่างกัน" />
          </div>
        </Step>
      </form>
      <section className="result" aria-labelledby="result-title">
        <h2 id="result-title">ผลคำนวณซะกาตผลผลิต</h2>
        <div role="status" className={`verdict ${r.status}`}>
          <p>{{ incomplete: "ข้อมูลยังไม่พอสำหรับคำนวณซะกาต", below: "ยังไม่ถึงเกณฑ์ตามข้อมูลที่กรอก", due: `ซะกาต${form.crop}ตามข้อมูลที่กรอก` }[r.status]}</p>
          {r.due !== null && <p className="total">{show(r.due)} กิโลกรัม</p>}
        </div>
        {r.status === "incomplete" && <Missing items={r.missing} />}
        {r.status !== "incomplete" && form.eligible === "yes" && <>
          <h3>สูตรทีละขั้น</h3>
          <ol className="formula">
            <li>ผลผลิต <b>{show(r.kg)}</b> กิโลกรัม เทียบกับ 5 วะสัก <b>{show(r.nisab)}</b> กิโลกรัม</li>
            {r.due !== null && <li>{show(r.kg)} × {r.rateText}% = <b>{show(r.due)}</b> กิโลกรัม</li>}
            {r.baht !== null && <li>เทียบเป็นเงิน {show(r.due!)} × {form.price} = <b>{show(r.baht)}</b> บาท</li>}
          </ol>
          <h3>หลักเกณฑ์ที่ใช้</h3>
          <ul className="dots">
            <li>วันที่เก็บเกี่ยว: {form.harvest && thaiDate(form.harvest)}</li>
            <li>น้ำหนัก 5 วะสัก: {form.nisabSource}</li>
            <li>อัตรา {r.rateText}%: {form.water === "mixed" ? form.mixSource : "หะดีษบุคอรี 1483"}</li>
            <li>ยังไม่ได้หักต้นทุนการผลิต เพราะแต่ละแนวให้หักต่างกัน</li>
          </ul>
          <p className="source">ปัดเป็น 2 ตำแหน่งเฉพาะตอนแสดงผล เศษตั้งแต่ครึ่งหนึ่งปัดขึ้น</p>
        </>}
        <Caveat />
        {r.status !== "incomplete" && <Print />}
      </section>
    </div>
  );
}
