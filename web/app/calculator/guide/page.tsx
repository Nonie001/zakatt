import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { fatwas } from "../../data";
import { Th } from "../../thai";
import { categories } from "../categories";
import { KnowledgePage } from "../shell";

export const metadata: Metadata = { title: "ซะกาตคืออะไร", description: "ความหมายของซะกาต ผู้มีหน้าที่จ่าย นิศอบ เฮาล์ และเวลาจ่ายของแต่ละประเภท" };

const terms = [
  ["นิศอบ", "เกณฑ์ทรัพย์สินขั้นต่ำ ถ้าทรัพย์สินต่ำกว่านี้ ยังไม่ถึงเกณฑ์จ่าย"],
  ["เฮาล์", "การถือครองครบหนึ่งปีจันทรคติ ใช้กับเงิน ทอง สินค้า และปศุสัตว์ แต่ไม่ใช้กับผลผลิตเกษตร"],
  ["ทรัพย์สินที่เข้าเกณฑ์ซะกาต", "ทรัพย์สินที่นำมารวมคำนวณ เช่น เงิน ทอง และสินค้าเพื่อขาย ไม่ใช่ทุกอย่างที่เป็นเจ้าของ"],
  ["วันครบกำหนดซะกาต", "วันที่ครบหนึ่งปีจันทรคตินับจากวันที่ทรัพย์สินถึงนิศอบ ใช้ยอดและราคาของวันนี้คำนวณ"],
];

const href = "/calculator/guide";

export default function Guide() {
  return (
    <KnowledgePage href={href} title="ซะกาตคืออะไร" lead="ความหมาย ใครต้องจ่าย และคำที่ควรรู้ก่อนเริ่มคำนวณ">
      <div className="two top">
        <div>
          <h2>ความหมาย</h2>
          <p className="lead"><Th>ซะกาตเป็นหน้าที่ทางศาสนาที่เกี่ยวกับทรัพย์สิน เมื่อมีทรัพย์สินถึงเกณฑ์และครบเงื่อนไข ต้องจ่ายส่วนที่กำหนดให้ผู้มีสิทธิ</Th></p>
          <p className="gap"><Th>ซะกาตต่างจากศอดะเกาะฮ์ ซึ่งเป็นการบริจาคโดยสมัครใจ จะให้เมื่อไร เท่าไร และแก่ใครก็ได้ตามความเหมาะสม</Th></p>
          <a className="text-link" href={fatwas[12].href} target="_blank" rel="noopener"><span>ดูคลิป <Th>{fatwas[12].title}</Th></span><span className="sr"> ในแท็บใหม่</span></a>
        </div>
        <div>
          <h2>ใครต้องจ่าย</h2>
          <p className="lead"><Th>มุสลิมที่เป็นเจ้าของทรัพย์สินถึงนิศอบ และครบเงื่อนไขของทรัพย์สินชนิดนั้น</Th></p>
          <p className="gap"><Th>คำนวณเป็นรายคนตามกรรมสิทธิ์จริง สามีภรรยาแยกคำนวณ ถ้าใช้บัญชีร่วมกัน ให้ตกลงก่อนว่าส่วนของแต่ละคนเท่าไร แล้วกรอกเฉพาะส่วนของตน</Th></p>
          <p className="gap">ทรัพย์สินของเด็กและผู้ที่ดูแลตนเองไม่ได้มีความเห็นต่างกัน ควรถามผู้รู้</p>
        </div>
      </div>
      <h2 className="gap-lg">คำที่ควรรู้</h2>
      <dl className="terms">{terms.map(([t, d]) => <div key={t}><dt><Th>{t}</Th></dt><dd><Th>{d}</Th></dd></div>)}</dl>
      <h2 className="gap-lg">คำนวณและจ่ายเมื่อไร</h2>
      <ul className="when">
        {categories.map((c) => (
          <li key={c.href}><Link href={c.href} className={c.tint}>
            <Image src={`/img/${c.src}.webp`} width={120} height={120} alt="" sizes="96px" />
            <div><h3><Th>{c.title}</Th></h3><p>{c.facts[0][2]}</p><p>{c.facts[2][2]}</p></div>
          </Link></li>
        ))}
      </ul>
      <details className="example gap">
        <summary>ดูตัวอย่างการคำนวณ</summary>
        <ul className="lines">
          <li><span>เงินสดและเงินฝาก</span><b>200,000</b></li><li><span>ทองที่เข้าเกณฑ์</span><b>50,000</b></li><li><span>สินค้าคงคลังเพื่อขาย</span><b>30,000</b></li>
          <li><span>ลูกหนี้ที่คาดว่าจะได้รับ</span><b>20,000</b></li><li><span>หนี้ที่หักได้</span><b>−40,000</b></li><li><span>ทรัพย์สินสุทธิ</span><b>260,000</b></li>
        </ul>
        <p><Th>ถ้าครบเฮาล์ และ 260,000 บาทไม่น้อยกว่านิศอบที่เลือก ซะกาต = 260,000 × 2.5% = 6,500 บาท</Th></p>
        <p className="source">ตัวอย่างนี้ใช้อธิบายสูตรเท่านั้น การถึงนิศอบต้องเทียบกับราคาทองหรือเงินของวันประเมินจริง</p>
      </details>
    </KnowledgePage>
  );
}
