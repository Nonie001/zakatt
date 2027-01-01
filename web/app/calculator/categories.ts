import { Banknote, BookOpen, CalendarClock, ChartNoAxesCombined, Gem, HandCoins, HeartHandshake, type LucideIcon, MoonStar, PawPrint, Percent, Scale, ScrollText, Store, Users, Wheat } from "lucide-react";

type Fact = [icon: LucideIcon, label: string, value: string];
type Category = { href: string; title: string; short: string; icon: LucideIcon; src: string; tint: string; tone: string; facts: Fact[] };

const yearly: Fact[] = [[CalendarClock, "เมื่อไร", "ครบหนึ่งปีจันทรคติ"], [Scale, "เกณฑ์", "ยอดรวมถึงนิศอบ"], [Percent, "จ่ายเท่าไร", "2.5% ของยอดสุทธิ"]];

/** ซะกาต 7 ประเภท */
export const categories: Category[] = [
  { href: "/calculator/fitrah", title: "ฟิตเราะฮ์", short: "จ่ายตามจำนวนคน ก่อนละหมาดอีดิลฟิตรี", icon: MoonStar, src: "zakat3d-fitrah", tint: "mint", tone: "green", facts: [
    [CalendarClock, "เมื่อไร", "ก่อนละหมาดอีดิลฟิตรี"], [Users, "เกณฑ์", "คิดตามจำนวนคน"], [HandCoins, "จ่ายเท่าไร", "อาหารหลักหนึ่งศออ์ต่อคน"],
  ] },
  { href: "/calculator/savings", title: "ออมและลงทุน", short: "เงินฝาก ทอง หุ้น คริปโท", icon: ChartNoAxesCombined, src: "zakat3d-savings", tint: "honey", tone: "tan", facts: yearly },
  { href: "/calculator/income", title: "รายได้และเงินเดือน", short: "ส่วนที่เหลือเก็บเมื่อครบปี", icon: Banknote, src: "zakat3d-income", tint: "sky", tone: "blue", facts: yearly },
  { href: "/calculator/business", title: "ธุรกิจ", short: "สินค้าเพื่อขายและเงินหมุนเวียน", icon: Store, src: "zakat3d-business", tint: "peach", tone: "coral", facts: yearly },
  { href: "/calculator/livestock", title: "ปศุสัตว์", short: "แพะ แกะ วัว ควาย อูฐ", icon: PawPrint, src: "zakat3d-livestock", tint: "sky", tone: "navy", facts: [
    [CalendarClock, "เมื่อไร", "ครบหนึ่งปีจันทรคติ"], [Scale, "เกณฑ์", "ตามชนิดและจำนวนตัว"], [HandCoins, "จ่ายเท่าไร", "ตามตารางของสัตว์ชนิดนั้น"],
  ] },
  { href: "/calculator/crops", title: "เกษตร", short: "ข้าว อินทผลัม และพืชผล", icon: Wheat, src: "zakat3d-crops", tint: "mint", tone: "green", facts: [
    [CalendarClock, "เมื่อไร", "ทันทีที่เก็บเกี่ยว"], [Scale, "เกณฑ์", "ผลผลิตถึง 5 วะสัก"], [Percent, "จ่ายเท่าไร", "10% หรือ 5% ตามวิธีให้น้ำ"],
  ] },
  { href: "/calculator/treasure", title: "สมบัติและแร่", short: "ทรัพย์ฝังดินและแร่ที่ขุดได้", icon: Gem, src: "zakat3d-treasure", tint: "honey", tone: "tan", facts: [
    [CalendarClock, "เมื่อไร", "เมื่อพบหรือขุดได้"], [Scale, "เกณฑ์", "ต่างกันตามมัซฮับ"], [Percent, "จ่ายเท่าไร", "20% หรือ 2.5% ตามประเภท"],
  ] },
];

export const knowledge: [href: string, title: string, icon: LucideIcon][] = [
  ["/calculator/guide", "ซะกาตคืออะไร", BookOpen],
  ["/calculator/recipients", "ผู้มีสิทธิรับ 8 กลุ่ม", HeartHandshake],
  ["/calculator/special", "กรณีที่ต้องถามผู้รู้", Scale],
  ["/calculator/references", "แหล่งอ้างอิง", ScrollText],
];
