import { BookOpen, CirclePlay, FileText, House, MapPin, Moon, Store } from "lucide-react";
import type { Metadata } from "next";
import { Rail } from "../client";
import { articles, fatwas, reportUrl, stories, totals, zakatDayVideo } from "../data";
import { Th } from "../thai";
import { Closing, CollageHero, Curves, Photo, Strip, VideoItem, Wave } from "../ui";

export const metadata: Metadata = { title: "ซะกาตข้อมูล", description: "คำวินิจฉัยเรื่องซะกาต บทความ รายงาน เรื่องราว และวิดีโอ" };

export default function Knowledge() {
  return (
    <main id="main">
      <CollageHero tone="navy" title="ซะกาตข้อมูล" lead="คำวินิจฉัย บทความ รายงาน และเรื่องราวจากพื้นที่ รวมไว้ในที่เดียว"
        photos={[{ src: "n-zakatday", alt: "ผู้ร่วมงานเลี้ยงละศีลอดในวันซะกาตประจำปี" }, { src: "leader-team", alt: "จุฬาราชมนตรีพูดคุยกับเจ้าหน้าที่กองซะกาต" }, { src: "sheikh", alt: "นายอรุณ บุญชม จุฬาราชมนตรี" }]}
        pills={[[`${fatwas.length}`, "คลิปคำวินิจฉัย"], ["2 ปี", "รายงานผลงาน"]]}>
        <div className="cta"><a className="btn" href="#fatwa">ดูคำวินิจฉัย</a><a className="text-link" href="#report">อ่านรายงาน</a></div>
      </CollageHero>
      <Strip items={[
        { icon: CirclePlay, title: "คำวินิจฉัย", text: `คลิปตอบคำถาม ${fatwas.length} ตอน`, href: "#fatwa" },
        { icon: FileText, title: "รายงาน", text: "ผลงานสองปีแรก", href: "#report" },
        { icon: MapPin, title: "เรื่องราว", text: "จากผู้รับในพื้นที่จริง", href: "#stories" },
        { icon: BookOpen, title: "บทความ", text: "คมคิดเรื่องซะกาต", href: "#articles" },
      ]} />

      <section className="section posters" id="fatwa">
        <Curves />
        <div className="wrap">
          <h2><Th>คำวินิจฉัยเรื่องซะกาต</Th></h2>
          <p className="lead">คำถามที่พบบ่อย {fatwas.length} ข้อ กดเพื่อดูคลิปคำตอบ</p>
          <Rail label="คลิป" className="videos clips-rail">{fatwas.map((v) => <VideoItem key={v.src} {...v} />)}</Rail>
        </div>
        <Wave color="sand" />
      </section>

      <section className="section sand lattice" id="report">
        <div className="wrap two report">
          <Photo src="report" alt="ปกรายงานผลการดำเนินงานกองซะกาต" sizes="320px" />
          <div>
            <h2>รายงานผลการดำเนินงาน</h2>
            <p className="lead">สรุปการช่วยเหลือ ฮ.ศ. 1446–1447</p>
            <dl className="figures"><div><dt>คนที่ได้รับ</dt><dd>{totals.people}</dd></div><div><dt>กรณี</dt><dd>{totals.cases}</dd></div><div><dt>บาท</dt><dd>{totals.baht}</dd></div></dl>
            <div className="cta"><a className="btn" href={reportUrl} target="_blank" rel="noopener">เปิดอ่านรายงาน<span className="sr"> ในแท็บใหม่</span></a></div>
          </div>
        </div>
        <Wave color="cream" flip />
      </section>

      <section className="section snug" id="stories">
        <div className="wrap">
          <h2>เรื่องราวจากพื้นที่</h2>
          <ul className="stories">
            {stories.map((s, i) => <li key={s.href}><div className="cover lattice">{i ? <Store aria-hidden="true" /> : <House aria-hidden="true" />}</div><p>{s.place}</p><h3><Th>{s.title}</Th></h3><a className="text-link" href={s.href} target="_blank" rel="noopener"><CirclePlay aria-hidden="true" />ดูคลิป<span className="sr">จาก{s.place} ในแท็บใหม่</span></a></li>)}
            <li><div className="cover lattice"><Moon aria-hidden="true" /></div><p>วิดีโอรายงานผล</p><h3><Th>วันซะกาตประจำปี ฮ.ศ. 1447</Th></h3><a className="text-link" href={zakatDayVideo} target="_blank" rel="noopener"><CirclePlay aria-hidden="true" />ดูคลิป<span className="sr">วันซะกาต ในแท็บใหม่</span></a></li>
          </ul>
        </div>
      </section>

      <section className="section snug" id="articles">
        <div className="wrap">
          <h2><Th>คมคิดเรื่องซะกาต</Th></h2>
          <ul className="thoughts">
            {articles.map((a) => <li key={a.src}><Photo src={a.src} alt={a.text} sizes="(max-width: 600px) 92vw, 380px" /><h3><Th>{a.title}</Th></h3><p className="muted">{a.by}</p></li>)}
          </ul>
        </div>
      </section>
      <Closing />
    </main>
  );
}
