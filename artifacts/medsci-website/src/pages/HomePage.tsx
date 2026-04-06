import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import {
  ArrowRight, ArrowLeft, BookOpen, Users, Microscope, Award, GraduationCap,
  Calendar, FileText, ChevronRight, Brain, Briefcase, Facebook, Shield,
  Phone, Mail, MapPin, Clock
} from "lucide-react";
import FacebookFeed from "@/components/FacebookFeed";

const heroSlides = [
  {
    category: "ประกาศ",
    badge: "badge-admission",
    date: "15 มีนาคม 2568",
    title: "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2568",
    excerpt: "สาขาวิชาวิทยาศาสตร์การแพทย์เปิดรับสมัครนักศึกษาใหม่ หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิทยาศาสตร์การแพทย์ (หลักสูตรใหม่ พ.ศ. 2567)",
    link: "/admissions",
    color: "from-blue-900/80 to-navy/90",
  },
  {
    category: "วิชาการ",
    badge: "badge-academic",
    date: "8 มีนาคม 2568",
    title: "หลักสูตร วท.บ. วิทยาศาสตร์การแพทย์ — บูรณาการ AI กับวิทยาศาสตร์สุขภาพ",
    excerpt: "หลักสูตรใหม่ 2567 เน้นบูรณาการปัญญาประดิษฐ์ เทคโนโลยีดิจิทัล และวิทยาการข้อมูลเข้ากับวิทยาศาสตร์การแพทย์",
    link: "/curriculum",
    color: "from-emerald-900/80 to-navy/90",
  },
  {
    category: "กิจกรรม",
    badge: "badge-activity",
    date: "1 มีนาคม 2568",
    title: "นักศึกษาได้รับรางวัลการแข่งขันวิชาการระดับชาติ",
    excerpt: "นักศึกษาชั้นปีที่ 3 คว้ารางวัลชนะเลิศการนำเสนอผลงานวิชาการในการประชุมวิชาการระดับชาติ",
    link: "/news",
    color: "from-orange-900/80 to-navy/90",
  },
  {
    category: "ประกันคุณภาพ",
    badge: "badge-qa",
    date: "5 กรกฎาคม 2568",
    title: "ผลการตรวจประเมิน AUN-QA Version 4.0 — Adequate as Expected",
    excerpt: "หลักสูตรผ่านการตรวจประเมินมาตรฐานคุณภาพ AUN-QA ครบทั้ง 8 เกณฑ์ จากคณะกรรมการผู้ทรงคุณวุฒิ",
    link: "/quality-assurance",
    color: "from-red-900/80 to-navy/90",
  },
];

const newsItems = [
  {
    id: 1, date: "15 มีนาคม 2568", category: "ประกาศ", badge: "badge-admission",
    title: "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2568",
    excerpt: "สาขาวิชาวิทยาศาสตร์การแพทย์เปิดรับสมัครนักศึกษาใหม่ประจำปีการศึกษา 2568 ตั้งแต่บัดนี้เป็นต้นไป",
  },
  {
    id: 2, date: "8 มีนาคม 2568", category: "กิจกรรม", badge: "badge-activity",
    title: "นักศึกษาได้รับรางวัลการแข่งขันวิชาการระดับชาติ",
    excerpt: "นักศึกษาชั้นปีที่ 3 คว้ารางวัลชนะเลิศการนำเสนอผลงานวิชาการในการประชุมวิชาการระดับชาติ",
  },
  {
    id: 3, date: "1 มีนาคม 2568", category: "วิชาการ", badge: "badge-academic",
    title: "โครงการแลกเปลี่ยนนักศึกษาระหว่างประเทศ",
    excerpt: "เปิดโอกาสให้นักศึกษาเข้าร่วมโครงการแลกเปลี่ยนกับมหาวิทยาลัยชั้นนำในต่างประเทศ",
  },
  {
    id: 4, date: "20 กุมภาพันธ์ 2568", category: "วิจัย", badge: "badge-research",
    title: "ผลงานวิจัยด้านวิทยาศาสตร์สุขภาพและ AI ได้รับการตีพิมพ์",
    excerpt: "ผลงานวิจัยของอาจารย์ประจำหลักสูตรได้รับการตีพิมพ์ในวารสารระดับนานาชาติ",
  },
];

const tags = [
  { label: "#ข่าวหลักสูตร", href: "/news" },
  { label: "#วิจัย", href: "/research" },
  { label: "#กิจกรรมนักศึกษา", href: "/gallery" },
  { label: "#ประกันคุณภาพ", href: "/quality-assurance" },
  { label: "#รับสมัคร", href: "/admissions" },
  { label: "#ผลงาน", href: "/research" },
  { label: "#AUN-QA", href: "/quality-assurance" },
  { label: "#AI+MedSci", href: "/about" },
];

const highlights = [
  { icon: Brain, title: "AI + วิทยาศาสตร์การแพทย์", desc: "บูรณาการปัญญาประดิษฐ์ เทคโนโลยีดิจิทัล และวิทยาการข้อมูลเข้ากับวิทยาศาสตร์การแพทย์" },
  { icon: Microscope, title: "ปฏิบัติการจริง", desc: "ฝึกปฏิบัติการทางห้องปฏิบัติการทันสมัย พร้อมสหกิจศึกษา ≥ 600 ชั่วโมง" },
  { icon: Briefcase, title: "ธุรกิจ + กฎหมายสุขภาพ", desc: "เรียนรู้การเป็นผู้ประกอบการสุขภาพ การตลาดดิจิทัล และกฎหมายการแพทย์" },
  { icon: Award, title: "6 อาชีพหลังจบ", desc: "นักวิทยาศาสตร์การแพทย์ นักเทคโนโลยีเครื่องมือแพทย์ สารสนเทศสุขภาพ ผู้ช่วยวิจัย และอื่น ๆ" },
];

const sidebarCategories = [
  { label: "ข่าวสาร", count: 5, href: "/news", color: "bg-blue-500" },
  { label: "วิจัย", count: 3, href: "/research", color: "bg-purple-500" },
  { label: "กิจกรรม", count: 4, href: "/gallery", color: "bg-orange-500" },
  { label: "ประกันคุณภาพ", count: 8, href: "/quality-assurance", color: "bg-red-500" },
  { label: "รับสมัคร", count: 2, href: "/admissions", color: "bg-amber-500" },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <>
      <section className="relative bg-navy overflow-hidden" aria-label="Top Stories">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 relative bg-navy-dark min-h-[380px] md:min-h-[420px] overflow-hidden group">
              {heroSlides.map((slide, idx) => (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-t ${slide.color}`} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-20">
                    <span className={`category-badge ${slide.badge} mb-3 inline-block`}>{slide.category}</span>
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-3">
                      {slide.title}
                    </h2>
                    <p className="text-white/70 text-sm mb-4 max-w-xl leading-relaxed line-clamp-2">{slide.excerpt}</p>
                    <div className="flex items-center gap-4">
                      <Link href={slide.link} className="btn-gold text-xs inline-flex items-center gap-1.5">
                        อ่านต่อ <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <span className="text-white/40 text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {slide.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 bg-black/40 text-white flex items-center justify-center hover:bg-gold hover:text-navy transition-all opacity-0 group-hover:opacity-100"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 bg-black/40 text-white flex items-center justify-center hover:bg-gold hover:text-navy transition-all opacity-0 group-hover:opacity-100"
                aria-label="Next slide"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      idx === currentSlide ? "bg-gold w-5" : "bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {heroSlides.slice(1, 4).map((slide, idx) => (
                <Link
                  key={idx}
                  href={slide.link}
                  className="relative bg-navy-dark p-5 flex-1 group overflow-hidden hover:bg-navy-dark/70 transition-colors border border-white/5"
                >
                  <span className={`category-badge ${slide.badge} text-[9px] mb-2 inline-block`}>{slide.category}</span>
                  <h3 className="text-sm font-bold text-white leading-snug group-hover:text-gold transition-colors line-clamp-2">
                    {slide.title}
                  </h3>
                  <span className="text-white/30 text-xs mt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {slide.date}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card border-b border-border py-3" aria-label="Popular tags">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
            <span className="text-xs font-bold text-foreground/50 uppercase tracking-wider flex-shrink-0">Popular:</span>
            {tags.map((tag) => (
              <Link key={tag.label} href={tag.href} className="tag-pill flex-shrink-0 whitespace-nowrap">
                {tag.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-10">

            <section aria-labelledby="news-heading">
              <div className="section-header">
                <h2 id="news-heading" className="section-title">ข่าวเด่น / Special Report</h2>
                <Link href="/news" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <article className="news-card md:row-span-2">
                  <div className="relative h-48 md:h-full bg-gradient-to-br from-navy to-blue-900 overflow-hidden flex items-end">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="relative p-5 z-10">
                      <span className={`category-badge ${newsItems[0].badge} mb-2 inline-block`}>{newsItems[0].category}</span>
                      <h3 className="text-lg font-extrabold text-white leading-snug mb-2">{newsItems[0].title}</h3>
                      <p className="text-white/60 text-sm leading-relaxed line-clamp-3">{newsItems[0].excerpt}</p>
                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-white/40 text-xs flex items-center gap-1"><Clock className="w-3 h-3" /> {newsItems[0].date}</span>
                        <Link href="/news" className="text-gold text-xs font-semibold hover:underline">อ่านต่อ →</Link>
                      </div>
                    </div>
                  </div>
                </article>

                <div className="flex flex-col gap-4">
                  {newsItems.slice(1).map((item, idx) => (
                    <article key={item.id} className="news-card flex gap-4 p-4">
                      <div className="w-10 h-10 bg-muted flex items-center justify-center flex-shrink-0 text-lg font-extrabold text-muted-foreground">
                        {String(idx + 2).padStart(2, "0")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className={`category-badge ${item.badge} text-[9px] mb-1 inline-block`}>{item.category}</span>
                        <h4 className="text-sm font-bold text-card-foreground leading-snug line-clamp-2 hover:text-gold transition-colors">
                          <Link href="/news">{item.title}</Link>
                        </h4>
                        <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {item.date}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section aria-labelledby="about-heading">
              <div className="section-header">
                <h2 id="about-heading" className="section-title">เกี่ยวกับหลักสูตร</h2>
                <Link href="/about" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {highlights.map((item) => (
                  <div key={item.title} className="news-card p-5 flex gap-4">
                    <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-gold" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-card-foreground mb-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-label="Program statistics">
              <div className="bg-navy p-6 md:p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                  {[
                    { num: "4", unit: "ปี", label: "ระยะเวลาศึกษา" },
                    { num: "126", unit: "หน่วยกิต", label: "หน่วยกิตรวม" },
                    { num: "96", unit: "หน่วยกิต", label: "วิชาเฉพาะ" },
                    { num: "6", unit: "อาชีพ", label: "เส้นทางอาชีพ" },
                  ].map((stat) => (
                    <div key={stat.label} className="text-white">
                      <div className="text-3xl md:text-4xl font-extrabold text-gold mb-1">
                        {stat.num}<span className="text-lg">{stat.unit}</span>
                      </div>
                      <div className="text-white/60 text-xs font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section aria-labelledby="curriculum-heading">
              <div className="section-header">
                <h2 id="curriculum-heading" className="section-title">หลักสูตรการเรียน</h2>
                <Link href="/curriculum" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="news-card p-5">
                <h3 className="font-bold text-card-foreground mb-3">โครงสร้างหลักสูตร (126 หน่วยกิต)</h3>
                <div className="space-y-3">
                  {[
                    { label: "หมวดวิชาศึกษาทั่วไป", credits: "24 หน่วยกิต", pct: 19, color: "bg-blue-500" },
                    { label: "หมวดวิชาเฉพาะ", credits: "96 หน่วยกิต", pct: 76, color: "bg-gold" },
                    { label: "หมวดวิชาเลือกเสรี", credits: "6 หน่วยกิต", pct: 5, color: "bg-emerald-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-card-foreground">{item.label}</span>
                        <span className="text-muted-foreground text-xs">{item.credits}</span>
                      </div>
                      <div className="w-full h-2 bg-muted overflow-hidden">
                        <div className={`h-full ${item.color} transition-all duration-500`} style={{ width: `${item.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/curriculum" className="inline-flex items-center gap-1 text-sm text-gold font-semibold mt-4 hover:underline">
                  ดูแผนการเรียนทั้งหมด <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

            <section aria-labelledby="faculty-heading">
              <div className="section-header">
                <h2 id="faculty-heading" className="section-title">คณาจารย์</h2>
                <Link href="/faculty" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="news-card p-5">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    "ผศ.ดร.สุระสิทธิ์ ทรงม้า",
                    "ผศ.ดร.จิราภรณ์ พงษ์โสภา",
                    "ผศ.ดร.ณัฏฐกานต์ เกตุคุ้ม",
                    "ผศ.อรุณศรี อื้อศรีวงศ์",
                    "อ.ดร.อมรรัตน์ สีสุกอง",
                    "อ.ดร.ภคพล สายหยุด",
                  ].map((name) => (
                    <div key={name} className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-muted flex items-center justify-center flex-shrink-0">
                        <Users className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="text-xs font-medium text-card-foreground leading-snug">{name}</span>
                    </div>
                  ))}
                </div>
                <Link href="/faculty" className="inline-flex items-center gap-1 text-sm text-gold font-semibold mt-4 hover:underline">
                  ดูคณาจารย์ทั้งหมด (13 ท่าน) <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

            <section aria-labelledby="research-heading">
              <div className="section-header">
                <h2 id="research-heading" className="section-title">ผลงานวิจัย</h2>
                <Link href="/research" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "การประยุกต์ใช้ AI ในการวินิจฉัยโรค", area: "ปัญญาประดิษฐ์ทางการแพทย์", badge: "badge-research" },
                  { title: "การพัฒนาชุดตรวจทางภูมิคุ้มกันวิทยา", area: "วิทยาศาสตร์การแพทย์", badge: "badge-research" },
                  { title: "สารสนเทศสุขภาพและ Big Data", area: "สารสนเทศสุขภาพ", badge: "badge-academic" },
                  { title: "นวัตกรรมเครื่องมือแพทย์ดิจิทัล", area: "เทคโนโลยีเครื่องมือแพทย์", badge: "badge-activity" },
                ].map((item) => (
                  <div key={item.title} className="news-card p-4 flex gap-3">
                    <div className="w-10 h-10 bg-muted flex items-center justify-center flex-shrink-0">
                      <Microscope className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <span className={`category-badge ${item.badge} text-[9px] mb-1 inline-block`}>{item.area}</span>
                      <h4 className="text-sm font-bold text-card-foreground leading-snug">{item.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="admission-heading">
              <div className="section-header">
                <h2 id="admission-heading" className="section-title">รับสมัครนักศึกษา</h2>
                <Link href="/admissions" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="news-card p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-card-foreground">เปิดรับสมัคร ปีการศึกษา 2568</h3>
                    <span className="text-xs text-muted-foreground">หลักสูตรวิทยาศาสตรบัณฑิต (วิทยาศาสตร์การแพทย์)</span>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-card-foreground">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-gold mt-1.5 flex-shrink-0" />
                    สำเร็จการศึกษาระดับ ม.6 แผนวิทย์-คณิต หรือเทียบเท่า
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-gold mt-1.5 flex-shrink-0" />
                    GPAX ≥ 2.00
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-gold mt-1.5 flex-shrink-0" />
                    ระยะเวลาศึกษา 4 ปี / 126 หน่วยกิต
                  </li>
                </ul>
                <Link href="/admissions" className="btn-gold text-xs inline-flex items-center gap-1.5 mt-4">
                  ดูรายละเอียดการรับสมัคร <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

            <section aria-labelledby="qa-heading">
              <div className="section-header">
                <h2 id="qa-heading" className="section-title">ประกันคุณภาพ AUN-QA</h2>
                <Link href="/quality-assurance" className="text-xs font-semibold text-gold flex items-center gap-1 hover:underline">
                  ดูทั้งหมด <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="news-card p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-accent" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-card-foreground">AUN-QA Version 4.0</h3>
                    <span className="text-xs text-muted-foreground">ผลการตรวจประเมิน: Adequate as Expected</span>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { c: "C1", score: 3 }, { c: "C2", score: 3 }, { c: "C3", score: 3 }, { c: "C4", score: 3 },
                    { c: "C5", score: 4 }, { c: "C6", score: 3 }, { c: "C7", score: 4 }, { c: "C8", score: "N/A" },
                  ].map((item) => (
                    <div key={item.c} className="text-center p-2 bg-muted">
                      <div className="text-[10px] font-bold text-muted-foreground">{item.c}</div>
                      <div className={`text-lg font-extrabold ${typeof item.score === "number" && item.score >= 4 ? "text-gold" : "text-card-foreground"}`}>
                        {item.score}
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/quality-assurance" className="inline-flex items-center gap-1 text-sm text-gold font-semibold mt-4 hover:underline">
                  ดูรายละเอียดทั้งหมด <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>

          </div>

          <aside className="space-y-6">
            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">อัพเดทล่าสุด</h3>
              <ol className="space-y-3">
                {newsItems.map((item, idx) => (
                  <li key={item.id} className="flex gap-3 group">
                    <span className="text-2xl font-extrabold text-muted-foreground/30 leading-none mt-0.5 select-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <Link href="/news" className="text-sm font-semibold text-card-foreground leading-snug group-hover:text-gold transition-colors line-clamp-2">
                        {item.title}
                      </Link>
                      <span className="text-xs text-muted-foreground mt-0.5 block">{item.date}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">หมวดหมู่</h3>
              <div className="space-y-2">
                {sidebarCategories.map((cat) => (
                  <Link key={cat.label} href={cat.href} className="flex items-center justify-between group py-1.5 border-b border-border last:border-0">
                    <div className="flex items-center gap-2">
                      <span className={`w-2.5 h-2.5 ${cat.color}`} />
                      <span className="text-sm text-card-foreground group-hover:text-gold transition-colors">{cat.label}</span>
                    </div>
                    <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 font-semibold">{cat.count}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">ลิงก์ด่วน</h3>
              <div className="space-y-1.5">
                {[
                  { icon: FileText, label: "การรับสมัคร", href: "/admissions" },
                  { icon: BookOpen, label: "หลักสูตร", href: "/curriculum" },
                  { icon: Calendar, label: "บริการนักศึกษา", href: "/student-services" },
                  { icon: Users, label: "บุคลากร", href: "/faculty" },
                  { icon: GraduationCap, label: "เอกสาร/แบบฟอร์ม", href: "/documents" },
                ].map((link) => (
                  <Link key={link.href} href={link.href} className="flex items-center gap-2.5 py-2 text-sm text-card-foreground hover:text-gold transition-colors border-b border-border last:border-0 group">
                    <link.icon className="w-4 h-4 text-muted-foreground group-hover:text-gold transition-colors" />
                    {link.label}
                    <ChevronRight className="w-3 h-3 ml-auto text-muted-foreground group-hover:text-gold" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">ข้อมูลติดต่อ</h3>
              <ul className="space-y-3 text-sm text-card-foreground">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
                  <span className="text-xs leading-relaxed">228-228/1-3 ถนนสิรินธร แขวงบางบำหรุ เขตบางพลัด กรุงเทพฯ 10700</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  <a href="tel:+6624239427" className="text-xs hover:text-gold transition-colors">0-2423-9427</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  <a href="mailto:medsci@dusit.ac.th" className="text-xs hover:text-gold transition-colors">medsci@dusit.ac.th</a>
                </li>
              </ul>
            </div>

            <div className="sidebar-widget">
              <h3 className="sidebar-widget-title">Facebook</h3>
              <FacebookFeed width={300} height={350} smallHeader />
            </div>
          </aside>
        </div>
      </div>

      <section className="bg-card border-t border-border py-10" aria-label="Call to action">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3">
            พร้อมที่จะเริ่มต้นอนาคตของคุณ?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto text-sm leading-relaxed">
            เข้าร่วมกับเราเพื่อเรียนรู้และพัฒนาทักษะด้านวิทยาศาสตร์การแพทย์
            บูรณาการ AI และเทคโนโลยีดิจิทัล เพื่ออาชีพที่มีคุณค่า
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/admissions" className="btn-gold inline-flex items-center gap-2">
              สมัครเรียนเลย <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="border-2 border-foreground/20 text-foreground px-5 py-2.5 text-sm font-bold hover:border-gold hover:text-gold transition-all">
              ติดต่อสอบถาม
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
