import { HandCoins, HandHeart, Handshake, Mail, MapPin, Phone, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "../client";
import { address, contact } from "../data";
import { Th } from "../thai";
import { Curves, Photo, SceneHero, Wave } from "../ui";

export const metadata: Metadata = { title: "ติดต่อ", description: "เบอร์โทร อีเมล ที่อยู่ และแบบฟอร์มติดต่อกองซะกาต สำนักจุฬาราชมนตรี" };

const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const topics = ["สอบถามเรื่องซะกาต", "สมัครอาสาสมัครซะกาต", "ร่วมเป็นเครือข่าย", "เรื่องอื่น ๆ"];

export default function Contact() {
  return (
    <main id="main">
      <SceneHero src="scene-dawn" title="ติดต่อกองซะกาต" lead="สอบถามเรื่องซะกาต แจ้งผู้ที่ต้องการความช่วยเหลือ หรือร่วมทำงานกับเรา">
        <div className="cta"><a className="btn orange" href={contact.tel}><Phone aria-hidden="true" />โทร {contact.phone}</a></div>
      </SceneHero>
      <div className="wrap strip-wrap">
        <ul className="ways">
          <li className="mint"><Phone aria-hidden="true" /><h2>โทรศัพท์</h2><p>{contact.phone}</p><a className="text-link" href={contact.tel}>โทรเลย</a></li>
          <li className="honey"><Mail aria-hidden="true" /><h2>อีเมล</h2><p>{contact.email}</p><a className="text-link" href={`mailto:${contact.email}`}>เขียนอีเมล</a></li>
          <li className="peach"><MapPin aria-hidden="true" /><h2>ที่อยู่</h2><p>{address}</p><a className="text-link" href={map} target="_blank" rel="noopener">เปิดแผนที่<span className="sr"> ในแท็บใหม่</span></a></li>
        </ul>
      </div>

      <section className="section">
        <Curves /><Curves right />
        <div className="wrap two top">
          <div>
            <h2>ส่งข้อความถึงเรา</h2>
            <p className="lead"><Th>กรอกแล้วกดปุ่ม ระบบจะเปิดอีเมลของคุณพร้อมข้อความให้ ตรวจแล้วกดส่งได้เลย</Th></p>
            <Photo className="wide tilt" src="team" alt="ทีมอาสาสมัครและเจ้าหน้าที่กองซะกาต" sizes="(max-width: 860px) 92vw, 540px" />
            <p className="source">ข้อมูลที่กรอกไม่ถูกเก็บไว้ในเว็บไซต์นี้</p>
          </div>
          <ContactForm topics={topics} />
        </div>
        <Wave color="green" />
      </section>

      <section className="section green lattice last">
        <div className="wrap">
          <h2>ติดต่อเรื่องไหน ไปทางไหน</h2>
          <div className="advisors cards four">
            <div><HandHeart aria-hidden="true" /><h3>แจ้งผู้ที่ต้องการความช่วยเหลือ</h3><p>โทรหาเจ้าหน้าที่ เจ้าหน้าที่จะสอบถามข้อมูลและกรอกคำขอให้</p><a className="text-link" href={contact.tel}>โทร {contact.phone}</a></div>
            <div><HandCoins aria-hidden="true" /><h3><Th>จ่ายซะกาตและขอใบเสร็จ</Th></h3><p>ดูเลขบัญชีและกรอกข้อมูลการโอน</p><Link className="text-link" href="/pay">ไปหน้าจ่ายซะกาต</Link></div>
            <div><Users aria-hidden="true" /><h3>สมัครอาสาสมัคร</h3><p>ดูงานในพื้นที่ แล้วส่งชื่อ จังหวัด และเบอร์โทร</p><Link className="text-link" href="/participate#volunteer">ดูงานอาสา</Link></div>
            <div><Handshake aria-hidden="true" /><h3>ร่วมเป็นเครือข่าย</h3><p>สำหรับองค์กร มัสยิด และชุมชน</p><a className="text-link" href={`mailto:${contact.email}?subject=${encodeURIComponent("ร่วมเป็นเครือข่าย")}`}>ส่งอีเมล</a></div>
          </div>
        </div>
      </section>
    </main>
  );
}
