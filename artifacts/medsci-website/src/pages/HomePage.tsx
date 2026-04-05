import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Microscope, Award, GraduationCap, Calendar, FileText, ChevronRight, Brain, Briefcase, Facebook, Shield } from "lucide-react";
import FacebookFeed from "@/components/FacebookFeed";

const newsItems = [
  {
    id: 1,
    date: "15 มีนาคม 2568",
    dateEn: "15 Mar 2025",
    category: "ประกาศ",
    title: "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2568",
    excerpt: "สาขาวิชาวิทยาศาสตร์การแพทย์เปิดรับสมัครนักศึกษาใหม่ประจำปีการศึกษา 2568 ตั้งแต่บัดนี้เป็นต้นไป",
  },
  {
    id: 2,
    date: "8 มีนาคม 2568",
    dateEn: "8 Mar 2025",
    category: "กิจกรรม",
    title: "นักศึกษาได้รับรางวัลการแข่งขันวิชาการระดับชาติ",
    excerpt: "นักศึกษาชั้นปีที่ 3 คว้ารางวัลชนะเลิศการนำเสนอผลงานวิชาการในการประชุมวิชาการระดับชาติ",
  },
  {
    id: 3,
    date: "1 มีนาคม 2568",
    dateEn: "1 Mar 2025",
    category: "วิชาการ",
    title: "โครงการแลกเปลี่ยนนักศึกษาระหว่างประเทศ",
    excerpt: "เปิดโอกาสให้นักศึกษาเข้าร่วมโครงการแลกเปลี่ยนกับมหาวิทยาลัยชั้นนำในต่างประเทศ",
  },
];

const highlights = [
  {
    icon: Brain,
    title: "AI + วิทยาศาสตร์การแพทย์",
    titleEn: "AI & Medical Sciences",
    desc: "บูรณาการปัญญาประดิษฐ์ เทคโนโลยีดิจิทัล และวิทยาการข้อมูลเข้ากับวิทยาศาสตร์การแพทย์",
  },
  {
    icon: Microscope,
    title: "ปฏิบัติการจริง",
    titleEn: "Hands-on Practice",
    desc: "ฝึกปฏิบัติการทางห้องปฏิบัติการทันสมัย พร้อมสหกิจศึกษา ≥ 600 ชั่วโมง",
  },
  {
    icon: Briefcase,
    title: "ธุรกิจ + กฎหมายสุขภาพ",
    titleEn: "Health Business & Law",
    desc: "เรียนรู้การเป็นผู้ประกอบการสุขภาพ การตลาดดิจิทัล และกฎหมายการแพทย์",
  },
  {
    icon: Award,
    title: "6 อาชีพหลังสำเร็จการศึกษา",
    titleEn: "6 Career Paths",
    desc: "นักวิทยาศาสตร์การแพทย์ นักเทคโนโลยีเครื่องมือแพทย์ สารสนเทศสุขภาพ ผู้ช่วยวิจัย และอื่น ๆ",
  },
];

const quickLinks = [
  { icon: FileText, label: "การรับสมัคร", href: "/admissions", color: "bg-blue-50 text-blue-700 border-blue-100" },
  { icon: BookOpen, label: "หลักสูตร", href: "/curriculum", color: "bg-emerald-50 text-emerald-700 border-emerald-100" },
  { icon: Calendar, label: "ปฏิทินการศึกษา", href: "/student-services", color: "bg-amber-50 text-amber-700 border-amber-100" },
  { icon: Users, label: "บุคลากร", href: "/faculty", color: "bg-purple-50 text-purple-700 border-purple-100" },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[580px] md:min-h-[650px] flex items-center overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-[hsl(195,55%,28%)]" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/30 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-white/20 -translate-x-1/4 translate-y-1/4" />
        </div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-white/80 text-sm mb-6">
              <span className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              มหาวิทยาลัยสวนดุสิต · Dusit University
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              สาขาวิชา<br />
              <span className="text-secondary">วิทยาศาสตร์การแพทย์</span>
            </h1>

            <p className="text-white/70 text-base mb-2">
              Bachelor of Science Program in Medical Sciences
            </p>

            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">
              บัณฑิตมีความสามารถด้านปฏิบัติการ วิเคราะห์ วิจัย
              และบูรณาการความรู้ด้านวิทยาศาสตร์การแพทย์และปัญญาประดิษฐ์
              เพื่อประกอบอาชีพได้อย่างมีจริยธรรม
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 bg-secondary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-secondary/90 transition-colors"
              >
                สมัครเรียน
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 bg-white/10 border border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors"
              >
                ดูหลักสูตร
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-border py-6" aria-label="Quick links">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 p-4 rounded-xl border ${link.color} hover:opacity-80 transition-opacity group`}
              >
                <link.icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-medium text-sm">{link.label}</span>
                <ChevronRight className="w-4 h-4 ml-auto group-hover:translate-x-0.5 transition-transform" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-background" aria-labelledby="highlights-heading">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <h2 id="highlights-heading" className="section-heading">จุดเด่นของหลักสูตร</h2>
            <p className="section-subheading">Program Highlights · หลักสูตรใหม่ พ.ศ. 2567</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-border card-hover"
              >
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-xs text-muted-foreground mb-2">{item.titleEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-12" aria-label="Program statistics">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "4", unit: "ปี", label: "ระยะเวลาศึกษา", sub: "Duration" },
              { num: "126", unit: "หน่วยกิต", label: "หน่วยกิตรวม", sub: "Total Credits" },
              { num: "96", unit: "หน่วยกิต", label: "วิชาเฉพาะ", sub: "Specialized Courses" },
              { num: "6", unit: "อาชีพ", label: "เส้นทางอาชีพ", sub: "Career Paths" },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <div className="text-4xl font-bold text-secondary mb-1">
                  {stat.num}<span className="text-xl">{stat.unit}</span>
                </div>
                <div className="font-medium">{stat.label}</div>
                <div className="text-white/50 text-xs">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30" aria-labelledby="news-heading">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 id="news-heading" className="section-heading">ข่าวสารและประกาศ</h2>
              <p className="section-subheading">News & Announcements</p>
            </div>
            <Link
              href="/news"
              className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              ดูทั้งหมด <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl border border-border overflow-hidden card-hover"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-accent text-primary px-2.5 py-1 rounded-full font-medium">
                      {item.category}
                    </span>
                    <time className="text-xs text-muted-foreground">{item.date}</time>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                  <Link
                    href="/news"
                    className="inline-flex items-center gap-1 text-sm text-primary font-medium mt-4 hover:gap-2 transition-all"
                  >
                    อ่านเพิ่มเติม <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white" aria-labelledby="social-heading">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h2 id="social-heading" className="text-xl font-bold text-primary">ติดตามข่าวสาร</h2>
                  <p className="text-xs text-muted-foreground">Facebook: MedSci SDU</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                ติดตามข่าวสาร กิจกรรม และประกาศล่าสุดจากสาขาวิชาวิทยาศาสตร์การแพทย์
                มหาวิทยาลัยสวนดุสิต ผ่านเพจ Facebook ของเรา
              </p>
              <a
                href="https://www.facebook.com/MedSciSDU/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <Facebook className="w-4 h-4" />
                ไปที่เพจ Facebook
              </a>

              <div className="mt-8 bg-primary/5 border border-primary/10 rounded-xl p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Shield className="w-5 h-5 text-primary" />
                  <h3 className="font-bold text-primary text-sm">ประกันคุณภาพ AUN-QA</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">
                  หลักสูตรดำเนินการตามเกณฑ์ AUN-QA Version 4.0 ครบทั้ง 8 เกณฑ์
                  เพื่อรับรองมาตรฐานคุณภาพระดับอาเซียน
                </p>
                <Link
                  href="/quality-assurance"
                  className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
                >
                  ดูรายละเอียด <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
            <div className="flex justify-center">
              <FacebookFeed width={400} height={500} smallHeader />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-muted/30" aria-label="Call to action">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            พร้อมที่จะเริ่มต้นอนาคตของคุณ?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto leading-relaxed">
            เข้าร่วมกับเราเพื่อเรียนรู้และพัฒนาทักษะด้านวิทยาศาสตร์การแพทย์
            บูรณาการ AI และเทคโนโลยีดิจิทัล เพื่ออาชีพที่มีคุณค่าในระบบสาธารณสุขไทย
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              สมัครเรียนเลย
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-3.5 rounded-lg font-semibold hover:bg-accent transition-colors"
            >
              ติดต่อสอบถาม
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
