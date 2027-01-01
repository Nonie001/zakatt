import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { TreasureForm } from "./form";

export const metadata: Metadata = { title: "คำนวณซะกาตสมบัติและแร่", description: "คำนวณซะกาตทรัพย์ฝังดิน (ริกาซ) และแร่ที่ขุดได้ ตามแนวของแต่ละมัซฮับ" };

export default function Treasure() {
  return (
    <CategoryPage href="/calculator/treasure" title="ซะกาตสมบัติและแร่" lead="ทรัพย์ฝังดินที่พบ (ริกาซ) และแร่ที่ขุดได้ ไม่ต้องรอครบปี">
      <TreasureForm />
    </CategoryPage>
  );
}
