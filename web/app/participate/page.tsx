import { ClipboardCheck, Filter, Gavel, HandCoins, Handshake, Inbox, MapPinned, PackageCheck, Phone, RefreshCw, Route, SearchCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { contact, indicators, steps, totals } from "../data";
import { Th } from "../thai";
import { Closing, CollageHero, Curves, MapLegend, Photo, Strip, ThailandMap, Wave } from "../ui";

export const metadata: Metadata = { title: "ซะกาตส่วนร่วม", description: "ขั้นตอนกลั่นกรองและติดตามผล พื้นที่ดำเนินงาน อาสาสมัคร และช่องทางร่วมสนับสนุน" };

const icons = [Inbox, Filter, SearchCheck, ClipboardCheck, Gavel, PackageCheck, RefreshCw];

export default function Participate() {
  return (
    <main id="main">
      <CollageHero tone="green" title="ซะกาตส่วนร่วม" lead="ทุกเคสผ่านขั้นตอนเดียวกัน มีผู้รับผิดชอบ มีเกณฑ์พิจารณาที่ชัดเจน และติดตามผลได้"
        photos={[{ src: "n-field", alt: "คณะทำงานและชุมชนถ่ายภาพร่วมกันระหว่างลงพื้นที่" }, { src: "team", alt: "ทีมอาสาสมัครและเจ้าหน้าที่กองซะกาต" }, { src: "house", alt: "บ้านยกพื้นริมน้ำที่ทีมงานลงพื้นที่เยี่ยม" }]}
        pills={[[`${totals.visits}`, "ครั้งที่ลงพื้นที่"], [`${totals.provinces}`, "จังหวัดที่ไปถึง"]]}>
        <div className="cta"><a className="btn" href="#volunteer">ร่วมเป็นอาสา</a><a className="text-link" href="#steps">ดูขั้นตอนการทำงาน</a></div>
      </CollageHero>
      <Strip items={[
        { icon: Route, title: "ขั้นตอน", text: "จากรับเรื่องถึงติดตามผล", href: "#steps" },
        { icon: MapPinned, title: "พื้นที่", text: `จัดสรรแล้ว ${totals.assisted} จังหวัด`, href: "#area" },
        { icon: Users, title: "อาสาสมัคร", text: "ร่วมทีมในจังหวัดของคุณ", href: "#volunteer" },
        { icon: HandCoins, title: "สนับสนุน", text: "จ่าย แจ้งเคส หรือร่วมเครือข่าย", href: "#support" },
      ]} />

      <section className="section" id="steps">
        <Curves right />
        <div className="wrap">
          <h2>จากรับเรื่องถึงติดตามผล</h2>
          <div className="flow">
            <ol className="steps">{steps.map(([title, text], i) => { const Icon = icons[i]; return <li key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{text}</p></li>; })}</ol>
          </div>
        </div>
        <Wave color="navy" />
      </section>

      <section className="section navy lattice">
        <div className="wrap">
          <h2>ผลการติดตามและประเมิน</h2>
          <dl className="indicators">{indicators.map(([value, label]) => <div key={label} className={value.endsWith("%") ? "ring" : undefined} style={{ "--p": parseFloat(value) } as CSSProperties}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className="source">ที่มา: รายงานผลการดำเนินงาน ฮ.ศ. 1446–1447</p>
        </div>
        <Wave color="cream" flip />
      </section>

      <section className="section" id="area">
        <div className="wrap two">
          <div>
            <h2>การลงพื้นที่</h2>
            <p className="lead"><Th>{`ลงพื้นที่แล้ว ${totals.visits} ครั้ง ครบ ${totals.provinces} จังหวัด และจัดสรรซะกาตถึงผู้รับใน ${totals.assisted} จังหวัด`}</Th></p>
            <MapLegend />
            <Photo className="wide" src="house" alt="บ้านยกพื้นริมน้ำที่ทีมงานลงพื้นที่เยี่ยม" sizes="(max-width: 860px) 92vw, 540px" />
          </div>
          <ThailandMap />
        </div>
      </section>

      <section className="section">
        <div className="wrap two" id="volunteer">
          <Photo className="wide tilt" src="team" alt="ทีมอาสาสมัครและเจ้าหน้าที่กองซะกาต" sizes="(max-width: 860px) 92vw, 540px" />
          <div>
            <h2><Th>อาสาสมัครซะกาต</Th></h2>
            <p className="lead"><Th>คณะทำงานซะกาตระดับภูมิภาคทำงานร่วมกับซะกาตแกนนำในระดับจังหวัด และซะกาตอาสาในพื้นที่</Th></p>
            <p className="gap">สนใจร่วมทีม ส่งชื่อ จังหวัด และเบอร์โทรมาทางอีเมล เจ้าหน้าที่จะติดต่อกลับ</p>
            <div className="cta"><a className="btn" href={`mailto:${contact.email}?subject=${encodeURIComponent("สมัครอาสาสมัครซะกาต")}`}>ส่งอีเมลสมัครอาสา</a></div>
          </div>
        </div>
        <Wave color="green" />
      </section>

      <section className="section green lattice last" id="support">
        <div className="wrap">
          <h2>ช่องทางร่วมสนับสนุน</h2>
          <div className="advisors cards">
            <div><HandCoins aria-hidden="true" /><h3><Th>จ่ายซะกาต</Th></h3><p><Th>โอนเข้าบัญชีกองซะกาต แล้วขอใบเสร็จได้จากหน้าเดียวกัน</Th></p><Link className="text-link" href="/pay">ไปหน้าจ่ายซะกาต</Link></div>
            <div><Phone aria-hidden="true" /><h3>แจ้งผู้ที่ต้องการความช่วยเหลือ</h3><p>โทรหาเจ้าหน้าที่ เจ้าหน้าที่จะสอบถามข้อมูลและกรอกคำขอให้</p><a className="text-link" href={contact.tel}>โทร {contact.phone}</a></div>
            <div><Handshake aria-hidden="true" /><h3>ร่วมเป็นเครือข่าย</h3><p>องค์กร มัสยิด และชุมชนที่ต้องการร่วมงาน ติดต่อได้ทางอีเมล</p><a className="text-link" href={`mailto:${contact.email}`}>ส่งอีเมล</a></div>
          </div>
        </div>
      </section>
      <Closing />
    </main>
  );
}
