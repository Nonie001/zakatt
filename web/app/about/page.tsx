import { Eye, Gauge, MapPinned, Quote, Scale } from "lucide-react";
import type { Metadata } from "next";
import { advisors, chair, team, timeline } from "../data";
import { Th } from "../thai";
import { Closing, CollageHero, Curves, Photo, Strip, Wave } from "../ui";

export const metadata: Metadata = { title: "ซะกาตขับเคลื่อน", description: "เจตนารมณ์ ที่มา วิสัยทัศน์ และคณะผู้ขับเคลื่อนกองซะกาต" };

export default function About() {
  return (
    <main id="main">
      <CollageHero tone="blue" title="ซะกาตขับเคลื่อน" lead="ยกระดับซะกาตจากบทบัญญัติ สู่สถาบันแห่งศรัทธา ที่มีระบบ ธรรมาภิบาล และขับเคลื่อนการเปลี่ยนชีวิตอย่างยั่งยืนในสังคมมุสลิม"
        photos={[{ src: "leaders", alt: "จุฬาราชมนตรีและคณะผู้ขับเคลื่อนกองซะกาต" }, { src: "n-2year", alt: "คณะทำงานกองซะกาตบนเวทีงานครบรอบ 2 ปี" }, { src: "podium", alt: "แท่นพิธีกองซะกาต ข้อความซะกาตเปลี่ยนชีวิต" }]}
        pills={[["2567", "เริ่มจัดตั้งกองซะกาต"], ["ปีที่ 3", "ของการทำงาน"]]} />
      <Strip items={[
        { icon: Gauge, title: "มีประสิทธิภาพ", text: "บริหารจัดการอย่างเป็นระบบ" },
        { icon: Eye, title: "โปร่งใส", text: "ตรวจสอบได้ทุกขั้นตอน" },
        { icon: MapPinned, title: "ทั่วถึง", text: "เข้าถึงผู้มีสิทธิในทุกพื้นที่" },
        { icon: Scale, title: "เป็นธรรม", text: "พิจารณาด้วยเกณฑ์เดียวกัน" },
      ]} />

      <section className="section">
        <Curves /><Curves right />
        <div className="wrap two message">
          <div className="portrait">
            <span className="shape" />
            <Photo src="sheikh" alt="นายอรุณ บุญชม จุฬาราชมนตรี" sizes="(max-width: 860px) 70vw, 380px" />
            <Photo className="small" src="leader-team" alt="จุฬาราชมนตรีพูดคุยกับเจ้าหน้าที่กองซะกาต" sizes="260px" />
          </div>
          <div>
            <h2>สาส์นแห่งปณิธาน</h2>
            <blockquote>
              <p><Th>ละหมาดคือเสาของศาสนา ซะกาตคือเสาหลักของสังคม ซะกาตเปรียบเหมือนดั่งอาวุธที่จะต่อสู้ประหัตประหารความยากจน</Th></p>
            </blockquote>
            <p><Th>ซะกาตจะได้ทำหน้าที่ของซะกาตได้อย่างเต็มที่ มีบทบาทที่สำคัญในการช่วยผดุงสังคมมุสลิมของเรา สร้างสังคมมุสลิมให้มีความเข้มแข็ง</Th></p>
            <p className="gap"><Th>ขอพระองค์อัลลอฮฺ ซุบฮานาฮูวาตาอาลา ได้โปรดให้กองทุนซะกาต สำนักจุฬาราชมนตรี อยู่ในความอุปถัมภ์ของมือบนทุก ๆ ท่าน ช่วยกันดูแล ช่วยกันตรวจสอบ และช่วยกันรักษาให้กองทุนนี้ให้ยั่งยืนและเป็นที่พึ่งพาของสังคมมุสลิมได้เป็นอย่างดี</Th></p>
            <p className="gap"><b>นายอรุณ บุญชม</b><br />เชค มูฮัมหมัดญะลาลุดดีน บินฮูเซ็น<br />จุฬาราชมนตรี</p>
          </div>
        </div>
        <Wave color="sand" />
      </section>

      <section className="section sand">
        <div className="wrap history">
          <div className="sticky">
            <h2>ที่มาและการเดินทาง</h2>
            <p className="lead"><Th>อาจารย์อรุณ บุญชม จุฬาราชมนตรี ดำริยกระดับการบริหารจัดการซะกาตให้มีประสิทธิภาพ โปร่งใส และเข้าถึงผู้มีสิทธิอย่างทั่วถึงและเป็นธรรม จึงมีบัญชาให้จัดตั้งกองซะกาตเมื่อวันที่ 28 สิงหาคม 2567</Th></p>
            <Photo className="wide" src="n-zakatday" alt="ผู้ร่วมงานเลี้ยงละศีลอดในวันซะกาตประจำปี" sizes="(max-width: 860px) 92vw, 460px" />
          </div>
          <ol className="timeline">
            {timeline.map(([date, title, text]) => <li key={date}><p className="date">{date}</p><h3><Th>{title}</Th></h3><p><Th>{text}</Th></p></li>)}
          </ol>
        </div>
        <Wave color="cream" flip />
      </section>

      <section className="section">
        <div className="wrap">
          <h2>คณะผู้ขับเคลื่อน</h2>
          <div className="chair">
            <Photo src={chair.src} alt="" sizes="180px" />
            <div>
              <blockquote><p><Th>ทุกบาทของซะกาตจึงเป็นอะมานะฮฺที่เราต้องรับผิดชอบ ทั้งต่ออัลลอฮฺพระผู้เป็นเจ้า ต่อผู้จ่ายซะกาต และต่อผู้มีสิทธิได้รับซะกาต</Th></p></blockquote>
              <h3>{chair.name}</h3><p>{chair.role}</p>
            </div>
          </div>
          <ul className="team">
            {team.map((p) => (
              <li key={p.src}>
                <Photo src={p.src} alt="" sizes="96px" />
                <div><h3>{p.name}</h3><p className="muted">{p.role}</p></div>
                <p className="quote"><Quote aria-hidden="true" /><Th>{p.quote}</Th></p>
              </li>
            ))}
          </ul>
        </div>
        <Wave color="green" />
      </section>

      <section className="section green lattice last">
        <div className="wrap">
          <h2>คณะที่ปรึกษา</h2>
          <div className="advisors cards">
            {advisors.map((a) => <div key={a.title}><h3>{a.title}</h3><ul>{a.names.map((n) => <li key={n}>{n}</li>)}</ul></div>)}
          </div>
        </div>
      </section>
      <Closing />
    </main>
  );
}
