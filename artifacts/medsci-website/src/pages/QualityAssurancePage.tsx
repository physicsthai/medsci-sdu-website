import PageHeader from "@/components/PageHeader";
import { Link } from "wouter";
import {
  Target,
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Users,
  HeartHandshake,
  Building2,
  TrendingUp,
  ChevronDown,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";

const aunQaCriteria = [
  {
    id: 1,
    icon: Target,
    title: "ผลลัพธ์การเรียนรู้ที่คาดหวัง",
    titleEn: "Expected Learning Outcomes",
    color: "bg-blue-50 text-blue-700 border-blue-200",
    iconColor: "bg-blue-100 text-blue-700",
    subcriteria: [
      { code: "1.1", text: "PLOs พัฒนาตาม Learning Taxonomy สอดคล้องกับวิสัยทัศน์/พันธกิจมหาวิทยาลัย และสื่อสารให้ผู้มีส่วนได้ส่วนเสียทราบ" },
      { code: "1.2", text: "CLOs ของทุกรายวิชา สอดคล้องกับ PLOs ของหลักสูตร (Curriculum Mapping)" },
      { code: "1.3", text: "PLOs ครอบคลุมทั้ง Generic Outcomes (สื่อสาร, แก้ปัญหา, IT, ทีม) และ Subject Specific Outcomes (ความรู้/ทักษะเฉพาะทาง)" },
      { code: "1.4", text: "ความต้องการของผู้มีส่วนได้ส่วนเสียภายนอก สะท้อนใน PLOs (มีกระบวนการรวบรวมและตกผลึก)" },
      { code: "1.5", text: "นักศึกษาบรรลุ PLOs เมื่อสำเร็จการศึกษา (มีระบบการวัดและยืนยัน)" },
    ],
    evidence: [
      "PLOs 9 ข้อ ครอบคลุม TQF-LOs 4 ด้าน (ความรู้, ทักษะ, จริยธรรม, ลักษณะบุคคล)",
      "Curriculum Mapping แสดงความสอดคล้อง CLOs ↔ PLOs ทุกรายวิชา",
      "สำรวจความต้องการจากผู้ประกอบการ ศิษย์เก่า นักศึกษา เพื่อพัฒนา PLOs",
      "ระบบทวนสอบผลสัมฤทธิ์: Formative + Summative ทุกรายวิชา",
      "ตรวจสอบภาวะการมีงานทำและความพึงพอใจผู้ใช้บัณฑิตหลังสำเร็จการศึกษา",
    ],
    relatedPage: "/about",
    relatedLabel: "ดู PLOs ทั้ง 9 ข้อ",
  },
  {
    id: 2,
    icon: BookOpen,
    title: "โครงสร้างและเนื้อหาหลักสูตร",
    titleEn: "Programme Structure and Content",
    color: "bg-emerald-50 text-emerald-700 border-emerald-200",
    iconColor: "bg-emerald-100 text-emerald-700",
    subcriteria: [
      { code: "2.1", text: "ข้อมูลหลักสูตรและรายวิชาครบถ้วน ทันสมัย และสื่อสารไปยังผู้มีส่วนได้ส่วนเสีย" },
      { code: "2.2", text: "การออกแบบหลักสูตร Constructive Alignment กับ PLOs (Curriculum Mapping)" },
      { code: "2.3", text: "มี feedback จากผู้มีส่วนได้ส่วนเสียภายนอกในการออกแบบหลักสูตร" },
      { code: "2.4", text: "แต่ละรายวิชามีส่วนร่วมในการบรรลุ PLOs อย่างชัดเจน" },
      { code: "2.5", text: "รายวิชาเรียงลำดับอย่างเป็นระบบ (พื้นฐาน → เฉพาะทาง) และบูรณาการ" },
      { code: "2.6", text: "มีทางเลือกให้นักศึกษา (วิชาเลือก/วิชาเลือกเสรี)" },
      { code: "2.7", text: "มีการทบทวนหลักสูตรเป็นระยะตามวงจร PDCA" },
    ],
    evidence: [
      "หลักสูตรใหม่ พ.ศ. 2567 (T20232157105484) ได้รับอนุมัติจากสภามหาวิทยาลัย 27 ต.ค. 2566",
      "โครงสร้าง 126 หน่วยกิต: 24 GE + 96 เฉพาะ + 6 เลือกเสรี",
      "แผนการศึกษา 4 ปีเรียงลำดับ: วิทย์พื้นฐาน → วิทย์การแพทย์ → AI/Digital → ธุรกิจ/กฎหมาย → สหกิจศึกษา",
      "10 วิชาเลือกให้นักศึกษาเลือกไม่น้อยกว่า 9 หน่วยกิต",
      "ทบทวนตามเกณฑ์ กมอ. พ.ศ. 2565 และมาตรฐานคุณวุฒิระดับอุดมศึกษา",
    ],
    relatedPage: "/curriculum",
    relatedLabel: "ดูโครงสร้างหลักสูตร",
  },
  {
    id: 3,
    icon: GraduationCap,
    title: "แนวทางการเรียนการสอน",
    titleEn: "Teaching and Learning Approach",
    color: "bg-purple-50 text-purple-700 border-purple-200",
    iconColor: "bg-purple-100 text-purple-700",
    subcriteria: [
      { code: "3.1", text: "ปรัชญาการศึกษาชัดเจน สื่อสารทั่วถึง สะท้อนในกิจกรรมการเรียนการสอน" },
      { code: "3.2", text: "กิจกรรมการเรียนการสอนให้ผู้เรียนมีส่วนร่วมอย่างรับผิดชอบ" },
      { code: "3.3", text: "กิจกรรมเน้น Active Learning" },
      { code: "3.4", text: "ส่งเสริมการเรียนรู้ตลอดชีวิต (Lifelong Learning)" },
      { code: "3.5", text: "ส่งเสริมกระบวนการวิจัยสำหรับนักศึกษา" },
    ],
    evidence: [
      "ปรัชญา: บัณฑิตมีความสามารถด้านปฏิบัติการ วิเคราะห์ วิจัย บูรณาการ AI อย่างมีจริยธรรม",
      "Problem-Based Learning (PBL) ในรายวิชาวิทยาศาสตร์การแพทย์",
      "Project-Based Learning ผ่านรายวิชา AI และ Digital Technology",
      "สหกิจศึกษา 600+ ชั่วโมง ในสถานประกอบการจริง",
      "รายวิชาภาษาอังกฤษเชิงวิชาชีพ 3 รายวิชา ส่งเสริมการนำเสนอวิชาการ",
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 4,
    icon: ClipboardCheck,
    title: "การประเมินผลนักศึกษา",
    titleEn: "Student Assessment",
    color: "bg-amber-50 text-amber-700 border-amber-200",
    iconColor: "bg-amber-100 text-amber-700",
    subcriteria: [
      { code: "4.1", text: "วิธีการประเมินหลากหลาย Constructive Alignment กับ CLOs/PLOs" },
      { code: "4.2", text: "มีเกณฑ์การให้คะแนนชัดเจน (Rubrics) ทั้ง Formative และ Summative" },
      { code: "4.3", text: "ให้ข้อมูลป้อนกลับแก่ผู้เรียนทันเวลา" },
      { code: "4.4", text: "มีกระบวนการทวนสอบ (Verification) ผลลัพธ์การเรียนรู้" },
    ],
    evidence: [
      "การวัดผล Formative: แบบฝึกหัด, Quiz, ใบงาน, รายงาน, การนำเสนอ",
      "การวัดผล Summative: สอบกลางภาค, สอบปลายภาค, โครงงาน, สหกิจศึกษา",
      "ทวนสอบ CLOs ทุกรายวิชาโดยอาจารย์ผู้รับผิดชอบหลักสูตร",
      "ทวนสอบ PLOs ผ่านแบบสำรวจสมรรถนะนักศึกษา + แหล่งฝึกประสบการณ์",
      "เกณฑ์สำเร็จการศึกษา: GPA ≥ 2.00, ผ่านทดสอบภาษาอังกฤษ, บรรลุ PLOs",
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 5,
    icon: Users,
    title: "อาจารย์",
    titleEn: "Academic Staff",
    color: "bg-rose-50 text-rose-700 border-rose-200",
    iconColor: "bg-rose-100 text-rose-700",
    subcriteria: [
      { code: "5.1", text: "แผนบุคลากรสายวิชาการมีขีดความสามารถเพียงพอ" },
      { code: "5.2", text: "อาจารย์มีคุณวุฒิและสมรรถนะตามข้อกำหนด" },
      { code: "5.3", text: "ภาระงานเหมาะสม สอดคล้องกับพันธกิจ" },
      { code: "5.4", text: "มีระบบส่งเสริม พัฒนา และประเมินอาจารย์" },
    ],
    evidence: [
      "อาจารย์ผู้รับผิดชอบหลักสูตร 5 คน + อาจารย์ประจำหลักสูตร 1 คน (ทั้งหมดเป็น ผศ.)",
      "อาจารย์ผู้สอน 7 คน ที่มีคุณวุฒิตรงหรือสัมพันธ์กับสาขา",
      "100% ของอาจารย์ผู้รับผิดชอบหลักสูตรมีปริญญาเอก",
      "มีผลงานวิชาการเผยแพร่ย้อนหลัง 5 ปี ตามเกณฑ์ ก.พ.อ.",
      "ภาระงานสอน 6 ชั่วโมง/สัปดาห์/อาจารย์",
    ],
    relatedPage: "/faculty",
    relatedLabel: "ดูข้อมูลอาจารย์",
  },
  {
    id: 6,
    icon: HeartHandshake,
    title: "บริการสนับสนุนนักศึกษา",
    titleEn: "Student Support Services",
    color: "bg-teal-50 text-teal-700 border-teal-200",
    iconColor: "bg-teal-100 text-teal-700",
    subcriteria: [
      { code: "6.1", text: "นโยบายการรับนักศึกษา เกณฑ์คัดเลือก สื่อสารทั่วถึง" },
      { code: "6.2", text: "บุคลากรสายสนับสนุนเพียงพอต่อบริการ" },
      { code: "6.3", text: "ระบบติดตามผลการเรียนและให้คำปรึกษา" },
      { code: "6.4", text: "กิจกรรมเสริมหลักสูตร (Co-Curricular Activities)" },
      { code: "6.5", text: "มีการประเมินและยกระดับบริการอย่างต่อเนื่อง" },
    ],
    evidence: [
      "รับสมัครผ่าน TCAS 4 รอบ สายวิทย์-คณิต / ≥ 15 หน่วยกิตวิทย์-คณิตพื้นฐาน",
      "ระบบอาจารย์ที่ปรึกษาวิชาการ 1:20 (อาจารย์:นักศึกษา)",
      "ระบบ REG ติดตามผลการเรียนรายภาค + แจ้งเตือนอัตโนมัติ",
      "กิจกรรมเสริมหลักสูตร: ค่ายวิทยาศาสตร์, อบรมทักษะเชิงวิชาชีพ, บำเพ็ญประโยชน์",
      "สำรวจความพึงพอใจนักศึกษาทุกภาคการศึกษา",
    ],
    relatedPage: "/student-services",
    relatedLabel: "ดูบริการนักศึกษา",
  },
  {
    id: 7,
    icon: Building2,
    title: "สิ่งอำนวยความสะดวกและโครงสร้างพื้นฐาน",
    titleEn: "Facilities & Infrastructure",
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
    iconColor: "bg-indigo-100 text-indigo-700",
    subcriteria: [
      { code: "7.1", text: "ห้องเรียน ห้องปฏิบัติการ ห้องสมุด คอมพิวเตอร์ เพียงพอต่อการเรียนรู้" },
      { code: "7.2", text: "มีแผนบำรุงรักษาและอัปเกรดสิ่งอำนวยความสะดวก" },
      { code: "7.3", text: "นโยบายความปลอดภัย สุขอนามัย และแผนฉุกเฉิน" },
    ],
    evidence: [
      "ห้องปฏิบัติการวิทยาศาสตร์การแพทย์พร้อมเครื่องมือมาตรฐาน",
      "ห้องคอมพิวเตอร์สำหรับงานด้าน AI, Data Analytics, Bioinformatics",
      "ระบบ LMS (Learning Management System) สำหรับการเรียนออนไลน์",
      "สำนักวิทยบริการและเทคโนโลยีสารสนเทศ (ห้องสมุดกลาง)",
      "แผนบำรุงรักษาเครื่องมือประจำปี + มาตรฐานความปลอดภัยห้องปฏิบัติการ",
    ],
    relatedPage: null,
    relatedLabel: null,
  },
  {
    id: 8,
    icon: TrendingUp,
    title: "ผลผลิตและผลลัพธ์",
    titleEn: "Output and Outcomes",
    color: "bg-orange-50 text-orange-700 border-orange-200",
    iconColor: "bg-orange-100 text-orange-700",
    subcriteria: [
      { code: "8.1", text: "อัตราการสำเร็จการศึกษาและการออกกลางคัน" },
      { code: "8.2", text: "ระยะเวลาเฉลี่ยในการสำเร็จการศึกษา" },
      { code: "8.3", text: "ภาวะการมีงานทำของบัณฑิต" },
      { code: "8.4", text: "ผลงานวิจัยและผลงานสร้างสรรค์" },
      { code: "8.5", text: "ความพึงพอใจของผู้มีส่วนได้ส่วนเสีย" },
    ],
    evidence: [
      "ติดตามภาวะการมีงานทำบัณฑิตภายใน 1 ปีหลังสำเร็จการศึกษา",
      "สำรวจความพึงพอใจผู้ใช้บัณฑิต/สถานประกอบการ ด้าน PLOs",
      "ผลงานวิจัยอาจารย์และนักศึกษาตีพิมพ์ในวารสารระดับชาติ/นานาชาติ",
      "นำผลการประเมินมาปรับปรุงตามวงจร PDCA",
      "6 อาชีพหลังสำเร็จการศึกษาตาม มคอ.2",
    ],
    relatedPage: "/research",
    relatedLabel: "ดูผลงานวิจัย",
  },
];

const curriculumMapping = [
  { course: "ฟิสิกส์สำหรับวิทยาศาสตร์การแพทย์", code: "4161301", plos: [1, 0, 0, 0, 0, 0, 1, 0, 0] },
  { course: "เคมีสำหรับวิทยาศาสตร์การแพทย์", code: "4161202", plos: [1, 1, 0, 0, 0, 0, 1, 0, 0] },
  { course: "ชีววิทยาสำหรับวิทยาศาสตร์การแพทย์", code: "4161101", plos: [1, 1, 0, 0, 0, 0, 0, 0, 0] },
  { course: "ภูมิคุ้มกันวิทยา", code: "4162102", plos: [1, 1, 0, 0, 0, 0, 1, 1, 0] },
  { course: "จุลชีววิทยาทางการแพทย์และปรสิตวิทยา", code: "4162103", plos: [1, 1, 0, 0, 0, 0, 1, 1, 0] },
  { course: "เทคโนโลยี AI ทางการแพทย์", code: "4163404", plos: [0, 0, 0, 1, 1, 0, 1, 0, 0] },
  { course: "ชีวสารสนเทศพื้นฐาน", code: "4163402", plos: [0, 0, 0, 1, 1, 0, 1, 0, 0] },
  { course: "กฎหมายด้านสุขภาพ", code: "4162501", plos: [0, 0, 0, 0, 0, 1, 0, 0, 1] },
  { course: "หลักการสร้างธุรกิจสุขภาพ", code: "4163501", plos: [0, 0, 0, 0, 0, 1, 1, 0, 1] },
  { course: "ภาษาอังกฤษสำหรับวิทยาศาสตร์การแพทย์", code: "4162701", plos: [0, 0, 1, 0, 0, 0, 0, 0, 0] },
  { course: "ภาษาอังกฤษเพื่อการนำเสนอวิชาการ", code: "4163701", plos: [0, 0, 1, 0, 0, 0, 0, 0, 1] },
  { course: "สหกิจศึกษาฯ", code: "4164801", plos: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
];

function CriterionCard({ criterion }: { criterion: typeof aunQaCriteria[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={`rounded-xl border overflow-hidden ${criterion.color}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-5 text-left hover:bg-white/50 transition-colors"
        aria-expanded={open}
      >
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${criterion.iconColor}`}>
          <criterion.icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-bold text-sm">
            เกณฑ์ {criterion.id}: {criterion.title}
          </div>
          <div className="text-xs opacity-70 mt-0.5">{criterion.titleEn}</div>
        </div>
        <ChevronDown className={`w-5 h-5 flex-shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="border-t border-current/10 bg-white p-5 space-y-5">
          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">เกณฑ์ย่อย (Sub-criteria)</h4>
            <div className="space-y-2">
              {criterion.subcriteria.map((sub) => (
                <div key={sub.code} className="flex items-start gap-2 text-sm">
                  <span className="flex-shrink-0 bg-primary/10 text-primary font-mono text-xs px-1.5 py-0.5 rounded mt-0.5">
                    {sub.code}
                  </span>
                  <span className="text-foreground/80 leading-relaxed">{sub.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-3">หลักฐาน/การดำเนินงาน</h4>
            <div className="space-y-2">
              {criterion.evidence.map((ev, i) => (
                <div key={i} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-foreground/80 leading-relaxed">{ev}</span>
                </div>
              ))}
            </div>
          </div>

          {criterion.relatedPage && (
            <Link
              href={criterion.relatedPage}
              className="inline-flex items-center gap-1 text-sm text-primary font-medium hover:gap-2 transition-all"
            >
              {criterion.relatedLabel} <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

export default function QualityAssurancePage() {
  const [showMapping, setShowMapping] = useState(false);

  return (
    <>
      <PageHeader
        title="ประกันคุณภาพ"
        titleEn="Quality Assurance (AUN-QA)"
        subtitle="การประกันคุณภาพหลักสูตรตามเกณฑ์ AUN-QA Version 4.0 ระดับหลักสูตร"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "ประกันคุณภาพ" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <section className="mb-12">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-2xl font-bold mb-3">AUN-QA Version 4.0</h2>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ ดำเนินการตามเกณฑ์
                  ASEAN University Network Quality Assurance (AUN-QA) ระดับหลักสูตร
                  เพื่อรับรองคุณภาพการศึกษาในระดับอาเซียน
                </p>
                <p className="text-white/60 text-xs">
                  อ้างอิง: Guide to AUN-QA Assessment at Programme Level, V.4, 2020
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { num: "8", label: "เกณฑ์หลัก", sub: "Criteria" },
                  { num: "9", label: "PLOs", sub: "Learning Outcomes" },
                  { num: "126", label: "หน่วยกิต", sub: "Credits" },
                  { num: "PDCA", label: "วงจรคุณภาพ", sub: "Improvement Cycle" },
                ].map((s) => (
                  <div key={s.label} className="bg-white/10 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-secondary">{s.num}</div>
                    <div className="text-xs font-medium mt-1">{s.label}</div>
                    <div className="text-xs text-white/50">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">เกณฑ์คุณภาพ AUN-QA 8 เกณฑ์</h2>
          <p className="text-muted-foreground text-sm mb-6">
            คลิกแต่ละเกณฑ์เพื่อดูเกณฑ์ย่อยและหลักฐานการดำเนินงาน
          </p>
          <div className="space-y-3">
            {aunQaCriteria.map((criterion) => (
              <CriterionCard key={criterion.id} criterion={criterion} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <button
            onClick={() => setShowMapping(!showMapping)}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="text-2xl font-bold text-primary">Curriculum Mapping (PLO-CLO)</h2>
            <ChevronDown className={`w-5 h-5 text-primary transition-transform ${showMapping ? "rotate-180" : ""}`} />
          </button>
          <p className="text-muted-foreground text-sm mb-4">
            ตัวอย่างการกระจายความรับผิดชอบของ PLOs ไปยังรายวิชาต่าง ๆ ในหลักสูตร
          </p>
          {showMapping && (
            <div className="bg-white border border-border rounded-xl overflow-hidden overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="text-left px-3 py-2.5 font-semibold min-w-[180px] sticky left-0 bg-primary z-10">รายวิชา</th>
                    <th className="px-2 py-2.5 font-semibold text-center">รหัส</th>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                      <th key={n} className="px-2 py-2.5 font-semibold text-center min-w-[40px]">
                        PLO{n}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {curriculumMapping.map((row, i) => (
                    <tr key={row.code} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-white" : "bg-muted/20"}`}>
                      <td className="px-3 py-2 font-medium text-foreground sticky left-0 bg-inherit z-10">{row.course}</td>
                      <td className="px-2 py-2 text-center text-muted-foreground font-mono">{row.code}</td>
                      {row.plos.map((v, j) => (
                        <td key={j} className="px-2 py-2 text-center">
                          {v ? (
                            <span className="inline-block w-5 h-5 bg-primary/20 text-primary rounded-full leading-5 font-bold">
                              ●
                            </span>
                          ) : (
                            <span className="text-muted-foreground/30">-</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6">วงจรคุณภาพ PDCA</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: "Plan",
                label: "วางแผน",
                color: "bg-blue-50 border-blue-200",
                items: ["กำหนด PLOs จากผู้มีส่วนได้ส่วนเสีย", "ออกแบบ Curriculum Mapping", "วางแผนกิจกรรมการเรียนรู้"],
              },
              {
                step: "Do",
                label: "ดำเนินงาน",
                color: "bg-emerald-50 border-emerald-200",
                items: ["จัดการเรียนการสอนตามแผน", "ประเมินผลตาม CLOs", "สหกิจศึกษา/ฝึกปฏิบัติ"],
              },
              {
                step: "Check",
                label: "ตรวจสอบ",
                color: "bg-amber-50 border-amber-200",
                items: ["ทวนสอบผลสัมฤทธิ์ CLOs/PLOs", "สำรวจความพึงพอใจ", "ติดตามภาวะการมีงานทำ"],
              },
              {
                step: "Act",
                label: "ปรับปรุง",
                color: "bg-rose-50 border-rose-200",
                items: ["ปรับปรุงรายวิชาจากผลทวนสอบ", "พัฒนาวิธีการสอน", "ทบทวนหลักสูตรตามรอบ"],
              },
            ].map((phase) => (
              <div key={phase.step} className={`rounded-xl border p-5 ${phase.color}`}>
                <div className="text-2xl font-bold text-primary mb-1">{phase.step}</div>
                <div className="text-sm font-medium text-foreground mb-3">{phase.label}</div>
                <ul className="space-y-1.5">
                  {phase.items.map((item) => (
                    <li key={item} className="text-xs text-foreground/70 flex items-start gap-1.5">
                      <span className="mt-1 w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-muted/40 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary mb-4">เอกสารอ้างอิง</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>1. ASEAN University Network Quality Assurance: Guide to AUN-QA Assessment at Programme Level, V.4, 2020</li>
            <li>2. กฎกระทรวงมาตรฐานหลักสูตรการศึกษาระดับอุดมศึกษา พ.ศ. 2565</li>
            <li>3. กฎกระทรวงมาตรฐานคุณวุฒิระดับอุดมศึกษา พ.ศ. 2565</li>
            <li>4. กฎกระทรวงการประกันคุณภาพการศึกษา พ.ศ. 2561</li>
            <li>5. มคอ.2 หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ พ.ศ. 2567</li>
            <li>6. ประกาศ กมอ. เรื่อง เกณฑ์มาตรฐานหลักสูตรระดับปริญญาตรี</li>
          </ul>
        </section>
      </div>
    </>
  );
}
