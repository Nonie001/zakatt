import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PosterRail } from "./client";
import { articles, causes, fatwas, news, totals } from "./data";
import { Th } from "./thai";
import { AccountCard, MapLegend, Photo, ThailandMap, VideoList, Wave } from "./ui";

const Squiggle = () => (
  <svg className="squiggle" viewBox="0 0 90 50" aria-hidden="true"><path d="M4 40C18 12 42 6 50 20S34 42 32 28 56 8 82 16M70 6l13 10-14 9" /></svg>
);

export default function Home() {
  return (
    <main id="main">
        <section className="hero">
          <svg className="blob" viewBox="0 0 1440 760" preserveAspectRatio="none" aria-hidden="true">
            <path fill="var(--sky)" d="M0 0h790c-90 70-170 150-130 270s60 250-130 310S160 600 0 500Z" />
            <path fill="var(--sand)" d="M0 560c240 130 470 130 700 90s470-70 740-10v120H0Z" />
            <path fill="var(--cream)" d="M0 640c300 110 560 80 800 55s420-20 640 25v41H0Z" />
          </svg>
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1><span>ศรัทธาที่ลงมือทำ</span> <span><Th>ซะกาตเปลี่ยนชีวิต</Th></span></h1>
              <p><Th>กองซะกาต สำนักจุฬาราชมนตรี รับและส่งต่อซะกาตถึงผู้มีสิทธิ์ทั่วประเทศ ด้วยระบบที่โปร่งใสและตรวจสอบได้</Th></p>
              <div className="cta"><Link className="btn" href="/pay">จ่ายซะกาต</Link><a className="text-link" href="#impact">ดูผลการดำเนินงาน</a></div>
              <p className="note" aria-hidden="true"><Squiggle />ร่วมเปลี่ยนชีวิตไปด้วยกัน</p>
            </div>
            <div className="collage">
              <Photo className="a" src="leader-team" alt="จุฬาราชมนตรีพูดคุยกับเจ้าหน้าที่กองซะกาต" sizes="(max-width: 860px) 60vw, 400px" preload />
              <Photo className="b" src="house" alt="บ้านยกพื้นริมน้ำที่ทีมงานลงพื้นที่เยี่ยม" sizes="(max-width: 860px) 45vw, 300px" />
              <Photo className="c" src="podium" alt="แท่นพิธีกองซะกาต ข้อความซะกาตเปลี่ยนชีวิต" sizes="(max-width: 860px) 45vw, 300px" />
              <Photo className="d" src="team" alt="ทีมอาสาสมัครและเจ้าหน้าที่กองซะกาต" sizes="(max-width: 860px) 60vw, 400px" />
              <span className="pill p1"><b>{totals.visits}</b> ครั้งที่ลงพื้นที่</span>
              <span className="pill p2"><b>{totals.cases}</b> กรณีช่วยเหลือ</span>
              <span className="pill p3"><b>{totals.assisted}</b> จังหวัดได้รับการจัดสรร</span>
            </div>
          </div>
        </section>

        <section className="section message" id="message">
          <div className="wrap two">
            <div className="portrait">
              <span className="shape" />
              <Photo src="sheikh" alt="นายอรุณ บุญชม จุฬาราชมนตรี" sizes="(max-width: 860px) 70vw, 380px" />
              <Photo className="small" src="leaders" alt="จุฬาราชมนตรีและคณะผู้ขับเคลื่อนกองซะกาต" sizes="260px" />
            </div>
            <div>
              <h2>สาส์นแห่งปณิธาน</h2>
              <blockquote>
                <p><Th>ละหมาดคือเสาของศาสนา ซะกาตคือเสาหลักของสังคม</Th></p>
                <p><Th>ซะกาตเปรียบเหมือนดั่งอาวุธที่จะต่อสู้ประหัตประหารความยากจน</Th></p>
              </blockquote>
              <p className="by"><b>นายอรุณ บุญชม</b><br />เชค มูฮัมหมัดญะลาลุดดีน บินฮูเซ็น<br />จุฬาราชมนตรี</p>
              <Link className="text-link" href="/about">อ่านสาส์นฉบับเต็มและที่มาของกองซะกาต</Link>
            </div>
          </div>
          <Wave color="sand" />
        </section>

        <section className="section sand" id="impact">
          <div className="wrap impact">
            <div>
              <h2><Th>ซะกาตของคุณไปถึงไหนแล้ว</Th></h2>
              <p className="lead">สองปีแรก ช่วยเหลือแล้ว <b>{totals.people} คน</b> ใน {totals.cases} กรณี ด้วยงบประมาณ <b>{totals.baht} บาท</b></p>
              <p className="source">ที่มา: รายงานผลการดำเนินงาน ฮ.ศ. 1446–1447</p>
            </div>
            <ul className="causes">
              {causes.map((c) => (
                <li key={c.title} className={c.color}>
                  <svg className="cause-pattern" viewBox="0 0 240 180" aria-hidden="true"><path d={c.pattern} /></svg>
                  <Image className="cause-art" src={`/img/${c.art}.webp`} alt="" width={300} height={300} sizes="(max-width: 576px) 72px, 88px" />
                  <div className="cause-copy"><p>{c.tagline}</p><h3>{c.title}</h3></div>
                  <div className="count"><i style={{ "--share": `${(c.cases / totals.cases) * 100}%` } as CSSProperties} /><span>{c.cases} กรณี</span></div>
                </li>
              ))}
            </ul>
          </div>
          <Wave color="cream" flip />
        </section>

        <section className="section" id="area">
          <div className="wrap two area">
            <div>
              <h2>ลงพื้นที่ครบทุกจังหวัด</h2>
              <p className="lead"><Th>{`ทีมงานลงพื้นที่แล้ว ${totals.provinces} จังหวัด และจัดสรรซะกาตถึงผู้รับใน ${totals.assisted} จังหวัด`}</Th></p>
              <MapLegend />
              <p className="source">หนึ่งช่องคือหนึ่งจังหวัด วางตามตำแหน่งโดยประมาณ</p>
              <Link className="text-link" href="/participate">ดูวิธีทำงานในพื้นที่</Link>
            </div>
            <ThailandMap />
          </div>
        </section>

        <section className="section news" id="news">
          <div className="wrap">
            <h2>ข่าวเด่น</h2>
            <ul className="news-grid">
              {news.map((n) => (
                <li key={n.src}>
                  <Photo src={n.src} alt={n.alt} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 290px" />
                  <div><h3><Th>{n.title}</Th></h3><p>{n.date}</p></div>
                </li>
              ))}
            </ul>
          </div>
          <Wave color="blue" />
        </section>

        <section className="section blue posters">
          <div className="wrap"><h2>โปสเตอร์รณรงค์</h2><PosterRail /></div>
          <Wave color="cream" flip />
        </section>

        <section className="section" id="articles">
          <div className="wrap media">
            <div>
              <h2>คมคิดเรื่องซะกาต</h2>
              <ul className="articles">
                {articles.map((a) => (
                  <li key={a.src}>
                    <Photo src={a.src} alt="" sizes="110px" />
                    <div><h3><Th>{a.title}</Th></h3><p>{a.by}</p></div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2>ถามตอบเรื่องซะกาต</h2>
              <VideoList className="videos" items={[fatwas[0], fatwas[9], fatwas[10]]} />
              <Link className="text-link" href="/knowledge">ดูคำวินิจฉัยทั้ง 15 ตอน</Link>
            </div>
          </div>
          <Wave color="sand" />
        </section>

        <section className="section sand pay-section" id="pay">
          <div className="wrap pay-banner">
            <div className="pay-copy">
              <p className="pay-kicker">ช่องทางชำระซะกาต</p>
              <h2><Th>จ่ายซะกาตด้วยการโอน</Th></h2>
              <p className="lead"><Th>โอนเข้าบัญชีกองซะกาตได้โดยตรง แล้วเก็บหลักฐานไว้สำหรับขอใบเสร็จ</Th></p>
              <div className="cta"><Link className="btn light" href="/pay">ไปหน้าจ่ายซะกาต</Link><Link className="text-link" href="/calculator">คำนวณซะกาตก่อนจ่าย</Link></div>
            </div>
            <AccountCard />
          </div>
        </section>
    </main>
  );
}
