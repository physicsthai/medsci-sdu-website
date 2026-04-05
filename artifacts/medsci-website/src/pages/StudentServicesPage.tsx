import PageHeader from "@/components/PageHeader";
import { ExternalLink, BookOpen, HeartPulse, GraduationCap, Wallet, Users, Calendar } from "lucide-react";

const services = [
  {
    icon: BookOpen,
    title: "บริการห้องสมุด",
    titleEn: "Library Services",
    desc: "เข้าถึงฐานข้อมูลวิชาการ วารสาร ตำรา และสื่อการเรียนรู้ออนไลน์",
    links: [
      { label: "ระบบห้องสมุดมหาวิทยาลัย", url: "https://library.dusit.ac.th" },
    ],
  },
  {
    icon: HeartPulse,
    title: "บริการสุขภาพ",
    titleEn: "Health Services",
    desc: "คลินิกสุขภาพนักศึกษา ประกันสุขภาพ และบริการดูแลสุขภาพจิต",
    links: [],
  },
  {
    icon: Wallet,
    title: "ทุนการศึกษา",
    titleEn: "Scholarships & Financial Aid",
    desc: "ทุนการศึกษาสำหรับนักศึกษาที่มีผลการเรียนดีและนักศึกษาที่ขาดแคลนทุนทรัพย์",
    links: [],
  },
  {
    icon: GraduationCap,
    title: "แนะแนวการศึกษาและอาชีพ",
    titleEn: "Academic & Career Guidance",
    desc: "คำปรึกษาด้านวิชาการ การวางแผนการศึกษา และการเตรียมพร้อมสู่ตลาดแรงงาน",
    links: [],
  },
  {
    icon: Users,
    title: "กิจกรรมนักศึกษา",
    titleEn: "Student Activities",
    desc: "ชมรม สโมสร กิจกรรมพัฒนาทักษะ และกิจกรรมส่งเสริมการเรียนรู้",
    links: [],
  },
  {
    icon: Calendar,
    title: "ปฏิทินการศึกษา",
    titleEn: "Academic Calendar",
    desc: "ตารางสอบ วันลงทะเบียน วันชำระเงิน และกำหนดการสำคัญในปีการศึกษา",
    links: [],
  },
];

const importantDates = [
  { event: "ลงทะเบียนเรียนภาคการศึกษาที่ 1", date: "มิถุนายน 2568", status: "upcoming" },
  { event: "เปิดภาคการศึกษาที่ 1", date: "สิงหาคม 2568", status: "upcoming" },
  { event: "สอบกลางภาค ภาคการศึกษาที่ 1", date: "ตุลาคม 2568", status: "upcoming" },
  { event: "สอบปลายภาค ภาคการศึกษาที่ 1", date: "ธันวาคม 2568", status: "upcoming" },
  { event: "ลงทะเบียนเรียนภาคการศึกษาที่ 2", date: "ธันวาคม 2568", status: "upcoming" },
];

export default function StudentServicesPage() {
  return (
    <>
      <PageHeader
        title="บริการนักศึกษา"
        titleEn="Student Services"
        subtitle="บริการและสิทธิประโยชน์สำหรับนักศึกษาสาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "บริการนักศึกษา" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Services Grid */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-6">บริการสำหรับนักศึกษา</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc) => (
              <div key={svc.title} className="bg-white rounded-xl border border-border p-6 card-hover">
                <div className="w-11 h-11 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <svc.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">{svc.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">{svc.titleEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{svc.desc}</p>
                {svc.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-primary font-medium hover:underline"
                  >
                    {link.label} <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Academic Calendar */}
        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-6">กำหนดการสำคัญ</h2>
          <div className="bg-white border border-border rounded-xl divide-y divide-border/50">
            {importantDates.map((item, i) => (
              <div key={i} className="flex items-center justify-between px-6 py-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{item.event}</span>
                </div>
                <span className="text-sm text-muted-foreground flex-shrink-0 ml-4">{item.date}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground italic mt-2">
            TODO: อัพเดตกำหนดการจากปฏิทินการศึกษาอย่างเป็นทางการของมหาวิทยาลัย
          </p>
        </section>

        {/* Useful Links */}
        <section>
          <h2 className="text-2xl font-bold text-primary mb-6">ลิงก์ที่เกี่ยวข้อง</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "ระบบบริการการศึกษา (REG)", url: "https://reg.dusit.ac.th", desc: "ลงทะเบียน ดูผลการเรียน" },
              { label: "ระบบอีเมลนักศึกษา", url: "#", desc: "อีเมลสำหรับนักศึกษา" },
              { label: "ระบบห้องสมุด", url: "https://library.dusit.ac.th", desc: "ค้นหาหนังสือและฐานข้อมูล" },
              { label: "เว็บไซต์มหาวิทยาลัย", url: "https://www.dusit.ac.th", desc: "ข้อมูลมหาวิทยาลัยสวนดุสิต" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-5 bg-white border border-border rounded-xl hover:border-primary hover:shadow-sm transition-all group"
              >
                <div>
                  <div className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors">
                    {link.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{link.desc}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
