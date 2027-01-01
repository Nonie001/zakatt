import { ClipboardCheck, HandHeart, Handshake, type LucideIcon, MoonStar, ReceiptText, Route, Unlink, Wallet } from "lucide-react";
import type { Metadata } from "next";
import { Th } from "../../thai";
import { KnowledgePage } from "../shell";

export const metadata: Metadata = { title: "ผู้มีสิทธิรับซะกาต 8 กลุ่ม", description: "ผู้มีสิทธิรับซะกาต 8 กลุ่มตามอัลกุรอาน ซูเราะฮ์อัตเตาบะฮ์ 9:60" };

const href = "/calculator/recipients";

const recipients: [LucideIcon, string, string][] = [
  [HandHeart, "ผู้ยากจน", "ผู้ที่แทบไม่มีทรัพย์สินหรือรายได้พอเลี้ยงชีพ"],
  [Wallet, "ผู้ขัดสน", "ผู้ที่มีบ้างแต่ไม่พอกับความจำเป็น"],
  [ClipboardCheck, "ผู้ทำงานจัดการซะกาต", "ผู้ได้รับมอบหมายให้เก็บ ดูแล และแจกจ่าย"],
  [Handshake, "ผู้ที่ต้องผูกไมตรีจิต", "ผู้ที่การช่วยเหลือจะทำให้หัวใจใกล้ชิดกับอิสลาม"],
  [Unlink, "การปลดปล่อยจากพันธนาการ", "เดิมหมายถึงการไถ่ทาสและเชลย"],
  [ReceiptText, "ผู้มีหนี้สิน", "ผู้ที่มีหนี้และไม่สามารถชำระได้"],
  [MoonStar, "ผู้ที่อยู่ในหนทางของอัลลอฮ์", "ขอบเขตของหมวดนี้มีความเห็นต่างกันมาก"],
  [Route, "ผู้เดินทางที่ขาดแคลน", "ผู้ที่ขาดเงินระหว่างทาง แม้มีทรัพย์สินที่บ้าน"],
];

export default function Recipients() {
  return (
    <KnowledgePage href={href} title="ผู้มีสิทธิรับซะกาต 8 กลุ่ม" lead="อัลกุรอานระบุไว้ในซูเราะฮ์อัตเตาบะฮ์ 9:60 รายละเอียดการใช้แต่ละหมวดในปัจจุบันอาจมีความเห็นต่างกัน">
          <ol className="eight">{recipients.map(([Icon, title, text]) => <li key={title}><Icon aria-hidden="true" /><h2><Th>{title}</Th></h2><p><Th>{text}</Th></p></li>)}</ol>
    </KnowledgePage>
  );
}
