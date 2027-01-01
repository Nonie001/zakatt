import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { WealthForm } from "../wealth-form";

export const metadata: Metadata = { title: "คำนวณซะกาตเงินออมและการลงทุน", description: "คำนวณซะกาตเงินฝาก ทอง หุ้น กองทุน และคริปโททีละขั้น" };

export default function Savings() {
  return (
    <CategoryPage href="/calculator/savings" title="ซะกาตออมและลงทุน" lead="เงินฝาก ทอง หุ้น กองทุน และคริปโทที่ถือครบปี" episodes={[6, 7, 8, 9, 12]}>
      <WealthForm start="cash" />
    </CategoryPage>
  );
}
