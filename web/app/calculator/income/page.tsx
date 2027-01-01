import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { WealthForm } from "../wealth-form";

export const metadata: Metadata = { title: "คำนวณซะกาตรายได้และเงินเดือน", description: "คำนวณซะกาตจากรายได้และเงินเดือนที่เหลือเก็บเมื่อครบปี" };

export default function Income() {
  return (
    <CategoryPage href="/calculator/income" title="ซะกาตรายได้และเงินเดือน" lead="คิดจากส่วนที่ยังเหลือเก็บในวันครบปี ส่วนที่ใช้หมดไปแล้วไม่นำมาคิด" episodes={[1, 3, 4, 5]}>
      <WealthForm start="income" />
      <div className="note-box no-print"><h3>เรื่องที่มีความเห็นต่างกัน</h3><p>บางแนวรวมรายได้ใหม่เข้ากับปีของทรัพย์สินเดิม บางแนวนับหนึ่งปีแยกตั้งแต่วันที่ได้รับ เครื่องคำนวณนี้รวมยอดที่เหลือทั้งหมดในวันเดียว</p></div>
    </CategoryPage>
  );
}
