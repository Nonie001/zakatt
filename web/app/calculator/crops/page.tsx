import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { CropsForm } from "./form";

export const metadata: Metadata = { title: "คำนวณซะกาตผลผลิตเกษตร", description: "คำนวณซะกาตผลผลิตเมื่อเก็บเกี่ยว ตามเกณฑ์ 5 วะสักและวิธีให้น้ำ" };

export default function Crops() {
  return (
    <CategoryPage href="/calculator/crops" title="ซะกาตเกษตร" lead="คิดจากน้ำหนักผลผลิตและวิธีให้น้ำ เมื่อเก็บเกี่ยว" episodes={[10]}>
      <CropsForm />
      <div className="note-box no-print"><h3>เรื่องที่มีความเห็นต่างกัน</h3><p>ชนิดพืชที่ต้องจ่าย การหักต้นทุน และการประเมินเป็นเงิน ให้ใช้แนวเดียวกันตลอดการคำนวณ ส่วนเงินที่ได้จากการขายและยังเหลืออยู่ ให้คิดในประเภทออมและลงทุน</p></div>
    </CategoryPage>
  );
}
