import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { WealthForm } from "../wealth-form";

export const metadata: Metadata = { title: "คำนวณซะกาตธุรกิจ", description: "คำนวณซะกาตสินค้าเพื่อขาย เงินสดของกิจการ และลูกหนี้การค้า" };

export default function Business() {
  return (
    <CategoryPage href="/calculator/business" title="ซะกาตธุรกิจ" lead="สินค้าเพื่อขาย เงินสดของกิจการ และลูกหนี้ที่คาดว่าจะเก็บได้" episodes={[2, 11]}>
      <WealthForm start="business" />
    </CategoryPage>
  );
}
