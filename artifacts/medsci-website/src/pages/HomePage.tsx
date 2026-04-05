import { Link } from "wouter";
import { ArrowRight, BookOpen, Users, Microscope, Award, GraduationCap, Calendar, FileText, ChevronRight, Brain, Briefcase, Facebook, Shield } from "lucide-react";
import FacebookFeed from "@/components/FacebookFeed";
import { useScrollReveal, useStaggerReveal } from "@/hooks/useScrollReveal";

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
  { icon: FileText, label: "การรับสมัคร", href: "/admissions", color: "bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300" },
  { icon: BookOpen, label: "หลักสูตร", href: "/curriculum", color: "bg-emerald-50 text-emerald-700 border-emerald-100 hover:border-emerald-300" },
  { icon: Calendar, label: "ปฏิทินการศึกษา", href: "/student-services", color: "bg-amber-50 text-amber-700 border-amber-100 hover:border-amber-300" },
  { icon: Users, label: "บุคลากร", href: "/faculty", color: "bg-purple-50 text-purple-700 border-purple-100 hover:border-purple-300" },
];

export default function HomePage() {
  const highlightsReveal = useStaggerReveal(highlights.length, 120);
  const statsReveal = useScrollReveal();
  const newsReveal = useStaggerReveal(newsItems.length, 150);
  const socialReveal = useScrollReveal();
  const ctaReveal = useScrollReveal();

  return (
    <>
      <section className="relative min-h-[580px] md:min-h-[680px] flex items-center overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 geometric-pattern" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/5 translate-x-1/3 -translate-y-1/3 animate-float" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-white/3 -translate-x-1/4 translate-y-1/4" />
        <div className="absolute top-1/2 right-1/4 w-64 h-64 rounded-full bg-gold/3 animate-float" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-gold/40 rounded-full animate-float" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/3 left-1/4 w-1.5 h-1.5 bg-white/20 rounded-full animate-float" style={{ animationDelay: "2s" }} />

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-5 py-2 text-white/70 text-sm mb-8 animate-fade-down backdrop-blur-sm">
              <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
              มหาวิทยาลัยสวนดุสิต · Dusit University
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold text-white leading-[1.15] mb-5 animate-fade-up tracking-tight">
              สาขาวิชา<br />
              <span className="text-gradient-gold">วิทยาศาสตร์การแพทย์</span>
            </h1>

            <p className="text-white/50 text-sm mb-2 tracking-wider uppercase animate-fade-up" style={{ animationDelay: "0.15s" }}>
              Bachelor of Science Program in Medical Sciences
            </p>

            <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-xl animate-fade-up" style={{ animationDelay: "0.2s" }}>
              บัณฑิตมีความสามารถด้านปฏิบัติการ วิเคราะห์ วิจัย
              และบูรณาการความรู้ด้านวิทยาศาสตร์การแพทย์และปัญญาประดิษฐ์
              เพื่อประกอบอาชีพได้อย่างมีจริยธรรม
            </p>

            <div className="flex flex-wrap gap-4 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 btn-primary-gradient text-navy-dark px-7 py-3.5 rounded-xl font-bold shadow-lg text-sm"
              >
                สมัครเรียน
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 btn-outline-glow bg-white/8 border border-white/25 text-white px-7 py-3.5 rounded-xl font-semibold backdrop-blur-sm text-sm"
              >
                ดูหลักสูตร
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border-b border-border/50 py-5 -mt-1 relative z-10" aria-label="Quick links">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 p-4 rounded-xl border-2 ${link.color} transition-all duration-300 group card-hover`}
              >
                <link.icon className="w-5 h-5 flex-shrink-0" />
                <span className="font-semibold text-sm">{link.label}</span>
                <ChevronRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" aria-labelledby="highlights-heading">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 id="highlights-heading" className="section-heading line-decoration line-decoration-center">จุดเด่นของหลักสูตร</h2>
            <p className="section-subheading mt-4">Program Highlights · หลักสูตรใหม่ พ.ศ. 2567</p>
          </div>
          <div ref={highlightsReveal.containerRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={item.title}
                className={`bg-white rounded-2xl p-7 border border-border/60 card-hover group transition-all duration-500 ${
                  highlightsReveal.visibleItems[idx] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div className="w-14 h-14 bg-navy/5 rounded-xl flex items-center justify-center mb-5 group-hover:bg-gold/10 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-7 h-7 text-navy group-hover:text-gold transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-foreground mb-1 text-base">{item.title}</h3>
                <p className="text-xs text-gold/80 mb-3 font-medium">{item.titleEn}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={statsReveal.ref}
        className={`relative overflow-hidden py-14 transition-all duration-700 ${statsReveal.isVisible ? "opacity-100" : "opacity-0"}`}
        aria-label="Program statistics"
      >
        <div className="absolute inset-0 gradient-navy" />
        <div className="absolute inset-0 geometric-pattern" />
        <div className="relative container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "4", unit: "ปี", label: "ระยะเวลาศึกษา", sub: "Duration" },
              { num: "126", unit: "หน่วยกิต", label: "หน่วยกิตรวม", sub: "Total Credits" },
              { num: "96", unit: "หน่วยกิต", label: "วิชาเฉพาะ", sub: "Specialized Courses" },
              { num: "6", unit: "อาชีพ", label: "เส้นทางอาชีพ", sub: "Career Paths" },
            ].map((stat, idx) => (
              <div
                key={stat.label}
                className={`text-white transition-all duration-700 ${statsReveal.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="text-4xl md:text-5xl font-extrabold text-gradient-gold mb-1.5">
                  {stat.num}<span className="text-xl md:text-2xl">{stat.unit}</span>
                </div>
                <div className="font-semibold text-white/90">{stat.label}</div>
                <div className="text-white/40 text-xs mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background" aria-labelledby="news-heading">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 id="news-heading" className="section-heading line-decoration">ข่าวสารและประกาศ</h2>
              <p className="section-subheading mt-4">News & Announcements</p>
            </div>
            <Link
              href="/news"
              className="text-sm text-navy font-semibold flex items-center gap-1.5 hover:gap-2.5 transition-all duration-300 hover:text-gold"
            >
              ดูทั้งหมด <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div ref={newsReveal.containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item, idx) => (
              <article
                key={item.id}
                className={`bg-white rounded-2xl border border-border/60 overflow-hidden card-hover group transition-all duration-500 ${
                  newsReveal.visibleItems[idx] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
              >
                <div className="p-7">
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="text-xs bg-navy/5 text-navy px-3 py-1.5 rounded-full font-semibold">
                      {item.category}
                    </span>
                    <time className="text-xs text-muted-foreground">{item.date}</time>
                  </div>
                  <h3 className="font-bold text-foreground mb-2.5 leading-snug line-clamp-2 group-hover:text-navy transition-colors duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {item.excerpt}
                  </p>
                  <Link
                    href="/news"
                    className="inline-flex items-center gap-1.5 text-sm text-navy font-semibold mt-5 hover:gap-2.5 hover:text-gold transition-all duration-300"
                  >
                    อ่านเพิ่มเติม <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={socialReveal.ref}
        className={`py-16 md:py-24 bg-white transition-all duration-700 ${socialReveal.isVisible ? "opacity-100" : "opacity-0"}`}
        aria-labelledby="social-heading"
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Facebook className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h2 id="social-heading" className="text-xl font-bold text-navy">ติดตามข่าวสาร</h2>
                  <p className="text-xs text-muted-foreground">Facebook: MedSci SDU</p>
                </div>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">
                ติดตามข่าวสาร กิจกรรม และประกาศล่าสุดจากสาขาวิชาวิทยาศาสตร์การแพทย์
                มหาวิทยาลัยสวนดุสิต ผ่านเพจ Facebook ของเรา
              </p>
              <a
                href="https://www.facebook.com/MedSciSDU/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <Facebook className="w-4 h-4" />
                ไปที่เพจ Facebook
              </a>

              <div className="mt-10 bg-gradient-to-br from-navy/5 to-navy/2 border border-navy/10 rounded-2xl p-7">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                    <Shield className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-bold text-navy text-sm">ประกันคุณภาพ AUN-QA</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  หลักสูตรดำเนินการตามเกณฑ์ AUN-QA Version 4.0 ครบทั้ง 8 เกณฑ์
                  เพื่อรับรองมาตรฐานคุณภาพระดับอาเซียน
                </p>
                <Link
                  href="/quality-assurance"
                  className="inline-flex items-center gap-1.5 text-sm text-navy font-semibold hover:gap-2.5 hover:text-gold transition-all duration-300"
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

      <section
        ref={ctaReveal.ref}
        className={`relative overflow-hidden py-20 md:py-28 transition-all duration-700 ${ctaReveal.isVisible ? "opacity-100" : "opacity-0"}`}
        aria-label="Call to action"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-navy/3 to-gold/5" />
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-navy mb-5 tracking-tight">
            พร้อมที่จะเริ่มต้นอนาคตของคุณ?
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            เข้าร่วมกับเราเพื่อเรียนรู้และพัฒนาทักษะด้านวิทยาศาสตร์การแพทย์
            บูรณาการ AI และเทคโนโลยีดิจิทัล เพื่ออาชีพที่มีคุณค่าในระบบสาธารณสุขไทย
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 btn-primary-gradient text-navy-dark px-9 py-4 rounded-xl font-bold shadow-lg"
            >
              สมัครเรียนเลย
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-navy text-navy px-9 py-4 rounded-xl font-bold hover:bg-navy hover:text-white transition-all duration-300"
            >
              ติดต่อสอบถาม
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
