import type { Metadata } from "next";
import { CategoryPage } from "../shell";
import { FitrahForm } from "./form";

export const metadata: Metadata = { title: "คำนวณซะกาตฟิตเราะฮ์", description: "คำนวณซะกาตฟิตเราะฮ์ตามจำนวนคนและอัตราในพื้นที่" };

export default function Fitrah() {
  return (
    <CategoryPage href="/calculator/fitrah" title="ซะกาตฟิตเราะฮ์" lead="จ่ายให้ตัวเองและคนในความดูแล คนละหนึ่งศออ์ของอาหารหลัก">
      <FitrahForm />
    </CategoryPage>
  );
}
