import type { Metadata } from "next";
import { KnowledgePage } from "../shell";

export const metadata: Metadata = { title: "แหล่งอ้างอิงเครื่องคำนวณซะกาต", description: "แหล่งอ้างอิงทางศาสนาและตัวเลขที่ใช้ในเครื่องคำนวณ พร้อมวันที่ทบทวน" };

const href = "/calculator/references";

const groups: { title: string; items: [use: string, source: string, href: string][] }[] = [
  { title: "อัลกุรอานและหะดีษ", items: [
    ["ผู้มีสิทธิรับ 8 กลุ่ม", "อัลกุรอาน 9:60", "https://quran.com/9/60"],
    ["แพะ แกะ อูฐ และอัตราหนึ่งในสี่สิบ (2.5%) ของเงิน", "เศาะฮีห์บุคอรี 1454", "https://sunnah.com/bukhari:1454"],
    ["นิศอบทอง 20 ดีนาร์ เงิน 200 ดิรฮัม และการครบหนึ่งปี", "สุนันอบูดาวูด 1573", "https://sunnah.com/abudawud:1573"],
    ["เกณฑ์ 5 วะสัก", "เศาะฮีห์บุคอรี 1405", "https://sunnah.com/bukhari:1405"],
    ["อัตรา 10% และ 5% ของผลผลิต", "เศาะฮีห์บุคอรี 1483", "https://sunnah.com/bukhari:1483"],
    ["วัวทุก 30 ตัวและทุก 40 ตัว", "สุนันอบูดาวูด 1576", "https://sunnah.com/abudawud:1576"],
    ["วัวทุก 30 ตัวและทุก 40 ตัว", "ญามิอ์ติรมิซี 623", "https://sunnah.com/tirmidhi:623"],
    ["หนึ่งในห้าของริกาซ", "เศาะฮีห์บุคอรี 1499", "https://sunnah.com/bukhari:1499"],
    ["ฟิตเราะฮ์หนึ่งศออ์ต่อคน จ่ายก่อนละหมาดอีด", "เศาะฮีห์บุคอรี 1503", "https://sunnah.com/bukhari:1503"],
    ["ฟิตเราะฮ์ที่จ่ายหลังละหมาดอีด", "สุนันอบูดาวูด 1609", "https://sunnah.com/abudawud:1609"],
  ] },
  { title: "การแปลงหน่วยและแนววินิจฉัย", items: [
    ["นิศอบ 85 / 595 กรัม", "Zakat Foundation of America", "https://www.zakat.org/how-zakat-calculated-on-wealth"],
    ["นิศอบ 87.48 / 612.36 กรัม", "National Zakat Foundation (สหราชอาณาจักร)", "https://nzf.org.uk/?p=7530"],
    ["เฮาล์เมื่อทรัพย์สินต่ำกว่านิศอบ", "Zakat Foundation of America", "https://www.zakat.org/when-is-zakat-due"],
    ["เครื่องประดับที่ใช้ส่วนตัว", "Zakat Foundation of America", "https://zakat.org/is-there-zakat-on-jewelry"],
    ["การหักหนี้ในแต่ละมัซฮับ", "SeekersGuidance", "https://seekersguidance.org/answers/hanafi-fiqh/which-debts-affect-zakat-for-both-debtor-and-creditor/"],
    ["หุ้นถือยาวและหุ้นซื้อขาย", "วารสารมหาวิทยาลัยอัลกอซิมียะฮ์", "https://journals.alqasimia.ac.ae/index.php/ie/article/view/433"],
    ["5 วะสักราว 612 กิโลกรัม", "IslamQA 149115", "https://islamqa.info/en/answers/149115"],
    ["ริกาซและแร่ในแต่ละมัซฮับ", "AmalKit", "https://amalkit.com/qa/zakat/zakat-on-buried-treasure-and-minerals"],
    ["นิศอบของริกาซและแร่", "Moustaqim", "https://moustaqim.com/en/fiqh/zakat/zakat-on-mines-and-treasures.html"],
    ["ข้าวสารราว 2.7 กิโลกรัมต่อคน", "สำนักมุฟตีเขตสหพันธ์ มาเลเซีย", "https://muftiwp.gov.my/en/artikel/irsyad-fatwa/irsyad-fatwa-khas-ramadhan-cat/785-amount-of-zakat-fitrah-is-not-decided-based-on-the-type-of-rice-staple-food-we-personally-eat"],
  ] },
  { title: "ราคาและน้ำหนักทองในไทย", items: [
    ["ราคาทองแท่ง 96.5% ประจำวัน", "สมาคมค้าทองคำ", "https://www.goldtraders.or.th/"],
    ["1 บาททอง = 15.244 กรัม (แท่ง) และ 15.16 กรัม (รูปพรรณ)", "ไทยรัฐ มันนี่", "https://www.thairath.co.th/money/investment/gold/2946329"],
  ] },
];

export default function References() {
  return (
    <KnowledgePage href={href} title="แหล่งอ้างอิง" lead="ที่มาของเกณฑ์และตัวเลขที่ใช้ในคู่มือและเครื่องคำนวณ">
          <div className="note-box"><h3>วันที่ทบทวน 1 มกราคม 2570</h3><p>ทีมจัดทำเว็บไซต์เทียบตัวเลขกับแหล่งด้านล่างแล้ว เนื้อหาศาสนาและค่าตั้งต้นยังรอการตรวจทานจากกองซะกาต</p></div>
          {groups.map((g) => (
            <section key={g.title} className="refs">
              <h2>{g.title}</h2>
              <ul>{g.items.map(([use, source, url]) => <li key={url}><span>{use}</span><a href={url} target="_blank" rel="noopener">{source}<span className="sr"> ในแท็บใหม่</span></a></li>)}</ul>
            </section>
          ))}
    </KnowledgePage>
  );
}
