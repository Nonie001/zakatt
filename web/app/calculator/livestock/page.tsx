import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { LivestockForm } from "./form";

export const metadata: Metadata = { title: "เกณฑ์ซะกาตปศุสัตว์", description: "ตารางเกณฑ์ซะกาตแพะ แกะ วัว ควาย และอูฐ ตามจำนวนตัว" };

export default function Livestock() {
  return (
    <CategoryPage href="/calculator/livestock" title="ซะกาตปศุสัตว์" lead="เลือกชนิดสัตว์และใส่จำนวนตัว แล้วดูเกณฑ์จากตาราง" episodes={[11]}>
      <LivestockForm />
    </CategoryPage>
  );
}
