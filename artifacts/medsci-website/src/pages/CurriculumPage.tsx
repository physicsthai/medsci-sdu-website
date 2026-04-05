import PageHeader from "@/components/PageHeader";
import { BookOpen, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";

const years = [
  {
    year: "ชั้นปีที่ 1",
    yearEn: "Year 1",
    semesters: [
      {
        label: "ภาคการศึกษาที่ 1",
        credits: 18,
        subjects: [
          { code: "GExxx01", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (1)", nameEn: "General Education Elective (1)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "GExxx02", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (2)", nameEn: "General Education Elective (2)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "4161301", name: "ฟิสิกส์สำหรับวิทยาศาสตร์การแพทย์", nameEn: "Physics for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
          { code: "4161202", name: "เคมีสำหรับวิทยาศาสตร์การแพทย์", nameEn: "Chemistry for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
          { code: "4161101", name: "ชีววิทยาสำหรับวิทยาศาสตร์การแพทย์", nameEn: "Biology for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
          { code: "4161302", name: "คณิตศาสตร์สำหรับวิทยาศาสตร์การแพทย์", nameEn: "Mathematics for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
        ],
      },
      {
        label: "ภาคการศึกษาที่ 2",
        credits: 18,
        subjects: [
          { code: "GExxx03", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (3)", nameEn: "General Education Elective (3)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "GExxx04", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (4)", nameEn: "General Education Elective (4)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "4161401", name: "การเขียนโปรแกรมสำหรับวิทยาศาสตร์การแพทย์", nameEn: "Programming for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
          { code: "4161303", name: "ชีวสถิติสำหรับวิทยาศาสตร์การแพทย์", nameEn: "Biostatistics for Medical Sciences", credits: "3(2-2-5)", type: "วิชาพื้นฐาน" },
          { code: "4161203", name: "เคมีอินทรีย์", nameEn: "Organic Chemistry", credits: "3(2-2-5)", type: "วิชาพื้นฐานเฉพาะด้าน" },
          { code: "4161102", name: "กายวิภาคศาสตร์และสรีรวิทยา", nameEn: "Anatomy and Physiology", credits: "3(3-0-6)", type: "วิชาพื้นฐานเฉพาะด้าน" },
        ],
      },
    ],
  },
  {
    year: "ชั้นปีที่ 2",
    yearEn: "Year 2",
    semesters: [
      {
        label: "ภาคการศึกษาที่ 1",
        credits: 18,
        subjects: [
          { code: "GExxx05", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (5)", nameEn: "General Education Elective (5)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "GExxx06", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (6)", nameEn: "General Education Elective (6)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "4162101", name: "พันธุศาสตร์จุลินทรีย์", nameEn: "Microbial Genetics", credits: "3(2-2-5)", type: "วิชาพื้นฐานเฉพาะด้าน" },
          { code: "4162102", name: "ภูมิคุ้มกันวิทยา", nameEn: "Immunology", credits: "3(3-0-6)", type: "วิชาพื้นฐานเฉพาะด้าน" },
          { code: "4162201", name: "เคมีวิเคราะห์ทางการแพทย์", nameEn: "Analytical Chemistry in Medicine", credits: "3(2-2-5)", type: "วิชาพื้นฐานเฉพาะด้าน" },
          { code: "4162701", name: "ภาษาอังกฤษสำหรับวิทยาศาสตร์การแพทย์", nameEn: "English for Medical Sciences", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
        ],
      },
      {
        label: "ภาคการศึกษาที่ 2",
        credits: 18,
        subjects: [
          { code: "GExxx07", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (7)", nameEn: "General Education Elective (7)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "GExxx08", name: "เลือกจากหมวดวิชาศึกษาทั่วไป (8)", nameEn: "General Education Elective (8)", credits: "3(x-x-x)", type: "วิชาศึกษาทั่วไป" },
          { code: "4162202", name: "ชีวเคมีทางการแพทย์", nameEn: "Medical Biochemistry", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4162103", name: "จุลชีววิทยาทางการแพทย์และปรสิตวิทยา", nameEn: "Medical Microbiology and Parasitology", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4162104", name: "พยาธิวิทยา", nameEn: "Pathology", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4162501", name: "กฎหมายที่เกี่ยวข้องทางด้านสุขภาพและวิทยาศาสตร์การแพทย์", nameEn: "Law Related to Health and Medical Sciences", credits: "3(3-0-6)", type: "วิชาเฉพาะด้าน" },
        ],
      },
    ],
  },
  {
    year: "ชั้นปีที่ 3",
    yearEn: "Year 3",
    semesters: [
      {
        label: "ภาคการศึกษาที่ 1",
        credits: 18,
        subjects: [
          { code: "4163101", name: "โรคติดเชื้ออุบัติใหม่อุบัติซ้ำและโรคไม่ติดต่อ", nameEn: "Emerging & Re-emerging Infectious Diseases and NCDs", credits: "3(3-0-6)", type: "วิชาเฉพาะด้าน" },
          { code: "4163401", name: "เทคโนโลยีเครื่องมือทางการแพทย์และการบริหารจัดการห้องปฏิบัติการ", nameEn: "Medical Device Technology and Lab Management", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163402", name: "ชีวสารสนเทศพื้นฐานทางวิทยาศาสตร์การแพทย์", nameEn: "Fundamental Bioinformatics in Medical Sciences", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163403", name: "การวิเคราะห์ข้อมูลขนาดใหญ่และการสร้างข้อมูลด้วยภาพในการดูแลสุขภาพ", nameEn: "Big Data Analytics and Visualization in Health Care", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163404", name: "เทคโนโลยีปัญญาประดิษฐ์ทางการแพทย์", nameEn: "Medical Artificial Intelligence Technology", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163701", name: "ภาษาอังกฤษเพื่อการนำเสนองานวิชาการ", nameEn: "English for Academic Presentation", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
        ],
      },
      {
        label: "ภาคการศึกษาที่ 2",
        credits: 18,
        subjects: [
          { code: "4163405", name: "สารสนเทศด้านสุขภาพดิจิทัล", nameEn: "Digital Health Informatics", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163406", name: "อินเทอร์เน็ตของสรรพสิ่งสำหรับงานด้านสุขภาพและการแพทย์", nameEn: "IoT for Health Care and Medicine", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "4163501", name: "หลักการสร้างธุรกิจสุขภาพและการแพทย์", nameEn: "Health and Medical Business Founding Principles", credits: "3(3-0-6)", type: "วิชาเฉพาะด้าน" },
          { code: "416xxxx", name: "เลือกจากกลุ่มวิชาเลือก (1)", nameEn: "Elective from list below (1)", credits: "3", type: "วิชาเลือก" },
          { code: "416xxxx", name: "เลือกจากกลุ่มวิชาเลือก (2)", nameEn: "Elective from list below (2)", credits: "3", type: "วิชาเลือก" },
          { code: "-", name: "เลือกเสรีจากรายวิชาที่เปิดสอนในมหาวิทยาลัย (1)", nameEn: "Free Elective from any program (1)", credits: "3", type: "วิชาเลือกเสรี" },
        ],
      },
    ],
  },
  {
    year: "ชั้นปีที่ 4",
    yearEn: "Year 4",
    semesters: [
      {
        label: "ภาคการศึกษาที่ 1",
        credits: 12,
        subjects: [
          { code: "4164501", name: "การประกอบการธุรกิจสุขภาพและการแพทย์", nameEn: "Health and Medical Business Operations", credits: "3(3-0-6)", type: "วิชาเฉพาะด้าน" },
          { code: "4164701", name: "ภาษาอังกฤษเพื่อธุรกิจและการเป็นผู้ประกอบการ", nameEn: "English for Business and Entrepreneurship", credits: "3(2-2-5)", type: "วิชาเฉพาะด้าน" },
          { code: "416xxxx", name: "เลือกจากกลุ่มวิชาเลือก (3)", nameEn: "Elective from list below (3)", credits: "3", type: "วิชาเลือก" },
          { code: "-", name: "เลือกเสรีจากรายวิชาที่เปิดสอนในมหาวิทยาลัย (2)", nameEn: "Free Elective from any program (2)", credits: "3", type: "วิชาเลือกเสรี" },
        ],
      },
      {
        label: "ภาคการศึกษาที่ 2",
        credits: 6,
        subjects: [
          { code: "4164801", name: "สหกิจศึกษาและการศึกษาเชิงบูรณาการกับการทำงาน", nameEn: "Cooperative and Work Integrated Education", credits: "6(600)", type: "ฝึกประสบการณ์" },
        ],
      },
    ],
  },
];

const typeColors: Record<string, string> = {
  "วิชาศึกษาทั่วไป": "bg-blue-50 text-blue-700",
  "วิชาพื้นฐาน": "bg-emerald-50 text-emerald-700",
  "วิชาพื้นฐานเฉพาะด้าน": "bg-teal-50 text-teal-700",
  "วิชาเฉพาะด้าน": "bg-purple-50 text-purple-700",
  "วิชาเลือก": "bg-amber-50 text-amber-700",
  "วิชาเลือกเสรี": "bg-gray-50 text-gray-600",
  "ฝึกประสบการณ์": "bg-orange-50 text-orange-700",
};

const electives = [
  { code: "4163601", name: "เภสัชและพิษวิทยา", nameEn: "Pharmacology and Toxicology", credits: "3(3-0-6)" },
  { code: "4163602", name: "โภชนวิทยากับสุขภาพและการชะลอวัย", nameEn: "Nutrition Science for Health and Anti-Aging", credits: "3(3-0-6)" },
  { code: "4163603", name: "ระบาดวิทยาและการควบคุมโรค", nameEn: "Epidemiology and Disease Control", credits: "3(2-2-5)" },
  { code: "4163604", name: "การเก็บตัวอย่างและความปลอดภัยทางการแพทย์", nameEn: "Sample Collection and Medical Safety", credits: "3(2-2-5)" },
  { code: "4164401", name: "การแพทย์แม่นยำและเทคโนโลยีจีโนมิกส์", nameEn: "Precision Medicine and Genomics Technologies", credits: "3(3-0-6)" },
  { code: "4164402", name: "คอมพิวเตอร์วิชันและการเรียนรู้เชิงลึกทางการแพทย์", nameEn: "Computer Vision and Medical Deep Learning", credits: "3(2-2-5)" },
  { code: "4164403", name: "การพัฒนาแอปพลิเคชันปัญญาประดิษฐ์ทางการแพทย์", nameEn: "Medical AI Applications Development", credits: "3(2-2-5)" },
  { code: "4164502", name: "นิติวิทยาศาสตร์และเทคนิคการสืบสวนทางนิติคอมพิวเตอร์", nameEn: "Forensic Science and Computer Forensics", credits: "3(2-2-5)" },
  { code: "4164503", name: "ธุรกิจสตาร์ตอัปสำหรับสุขภาพและการแพทย์", nameEn: "Health and Medical Startups", credits: "3(2-2-5)" },
  { code: "4164504", name: "การตลาดดิจิทัลและดิจิทัลคอนเทนต์สำหรับธุรกิจสุขภาพ", nameEn: "Digital Marketing and Digital Content for Health Businesses", credits: "3(2-2-5)" },
];

function YearAccordion({ year }: { year: typeof years[0] }) {
  const [open, setOpen] = useState(false);
  const totalCredits = year.semesters.reduce((sum, s) => sum + s.credits, 0);

  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 bg-white hover:bg-muted/30 transition-colors text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-foreground">{year.year}</div>
            <div className="text-xs text-muted-foreground">{year.yearEn}</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="font-semibold text-primary text-lg">{totalCredits}</div>
            <div className="text-xs text-muted-foreground">หน่วยกิต</div>
          </div>
          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
        </div>
      </button>

      {open && (
        <div className="border-t border-border bg-muted/20">
          {year.semesters.map((sem) => (
            <div key={sem.label}>
              <div className="px-5 py-3 bg-primary/5 border-b border-border/50 flex items-center justify-between">
                <span className="font-semibold text-sm text-primary">{sem.label}</span>
                <span className="text-xs text-muted-foreground">{sem.credits} หน่วยกิต</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">รหัสวิชา</th>
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">ชื่อวิชา</th>
                      <th className="text-left px-5 py-2.5 font-semibold text-muted-foreground text-xs">ประเภท</th>
                      <th className="text-right px-5 py-2.5 font-semibold text-muted-foreground text-xs">หน่วยกิต</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sem.subjects.map((sub) => (
                      <tr key={sub.code + sub.name} className="border-b border-border/50 last:border-0 hover:bg-white transition-colors">
                        <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">{sub.code}</td>
                        <td className="px-5 py-2.5">
                          <div className="font-medium text-foreground text-sm">{sub.name}</div>
                          <div className="text-xs text-muted-foreground">{sub.nameEn}</div>
                        </td>
                        <td className="px-5 py-2.5">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium whitespace-nowrap ${typeColors[sub.type] || "bg-gray-100 text-gray-700"}`}>
                            {sub.type}
                          </span>
                        </td>
                        <td className="px-5 py-2.5 text-right font-semibold text-primary text-xs">{sub.credits}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CurriculumPage() {
  const [showElectives, setShowElectives] = useState(false);

  return (
    <>
      <PageHeader
        title="หลักสูตร"
        titleEn="Curriculum / Program Structure"
        subtitle="หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ หลักสูตรใหม่ พ.ศ. 2567"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "หลักสูตร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "หน่วยกิตรวม", value: "126", sub: "Total Credits" },
            { label: "ระยะเวลา", value: "4 ปี", sub: "Duration" },
            { label: "วิชาศึกษาทั่วไป", value: "24", sub: "General Education" },
            { label: "วิชาเฉพาะ", value: "96", sub: "Specialized Courses" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-border rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
              <div className="text-sm font-medium text-foreground">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </div>
          ))}
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-6">โครงสร้างหน่วยกิต</h2>
          <div className="bg-white border border-border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="text-left px-6 py-4 font-semibold">หมวดวิชา</th>
                  <th className="text-left px-6 py-4 font-semibold">Course Category</th>
                  <th className="text-right px-6 py-4 font-semibold">หน่วยกิต</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { th: "หมวดวิชาศึกษาทั่วไป", en: "General Education", credits: 24, indent: false },
                  { th: "หมวดวิชาเฉพาะ", en: "Specialized Courses", credits: 96, indent: false },
                  { th: "วิชาพื้นฐาน", en: "Foundation Courses", credits: 33, indent: true },
                  { th: "— กลุ่มวิชาพื้นฐานทางวิทยาศาสตร์และคณิตศาสตร์", en: "Science & Mathematics", credits: 18, indent: true },
                  { th: "— กลุ่มวิชาพื้นฐานเฉพาะด้าน", en: "Specialized Foundation", credits: 15, indent: true },
                  { th: "วิชาเฉพาะด้าน", en: "Specialized Courses", credits: 48, indent: true },
                  { th: "— กลุ่มวิชาวิทยาศาสตร์การแพทย์", en: "Medical Sciences", credits: 18, indent: true },
                  { th: "— กลุ่มวิชาปัญญาประดิษฐ์และเทคโนโลยีดิจิทัล", en: "AI & Digital Technology", credits: 12, indent: true },
                  { th: "— กลุ่มวิชาธุรกิจและกฎหมายด้านสุขภาพ", en: "Health Business & Law", credits: 9, indent: true },
                  { th: "— กลุ่มวิชาภาษาอังกฤษเชิงวิชาชีพ", en: "Professional English", credits: 9, indent: true },
                  { th: "วิชาเลือก", en: "Electives", credits: 9, indent: true },
                  { th: "วิชาฝึกประสบการณ์วิชาชีพ", en: "Professional Training", credits: 6, indent: true },
                  { th: "หมวดวิชาเลือกเสรี", en: "Free Electives", credits: 6, indent: false },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-white" : "bg-muted/20"} ${row.indent ? "text-muted-foreground" : "font-medium"}`}>
                    <td className={`px-6 py-3 ${row.indent ? "pl-10" : ""}`}>{row.th}</td>
                    <td className="px-6 py-3 text-muted-foreground">{row.en}</td>
                    <td className="px-6 py-3 text-right font-semibold text-primary">{row.credits}</td>
                  </tr>
                ))}
                <tr className="bg-primary/10 font-bold">
                  <td className="px-6 py-4 text-primary">รวมทั้งสิ้น</td>
                  <td className="px-6 py-4 text-primary">Total</td>
                  <td className="px-6 py-4 text-right text-primary text-lg">126</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">แผนการศึกษาตามชั้นปี</h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            คลิกที่ชั้นปีเพื่อดูรายวิชาตามแผนการศึกษา / Click to expand each year
          </p>
          <div className="space-y-3">
            {years.map((year) => (
              <YearAccordion key={year.year} year={year} />
            ))}
          </div>
        </section>

        <section className="mb-12">
          <button
            onClick={() => setShowElectives(!showElectives)}
            className="flex items-center gap-3 mb-6 group"
          >
            <h2 className="text-2xl font-bold text-primary">วิชาเลือก (ไม่น้อยกว่า 9 หน่วยกิต)</h2>
            <ChevronDown className={`w-5 h-5 text-primary transition-transform ${showElectives ? "rotate-180" : ""}`} />
          </button>
          {showElectives && (
            <div className="bg-white border border-border rounded-xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-amber-50 border-b border-border">
                    <th className="text-left px-5 py-3 font-semibold text-amber-800 text-xs">รหัสวิชา</th>
                    <th className="text-left px-5 py-3 font-semibold text-amber-800 text-xs">ชื่อวิชา</th>
                    <th className="text-right px-5 py-3 font-semibold text-amber-800 text-xs">หน่วยกิต</th>
                  </tr>
                </thead>
                <tbody>
                  {electives.map((el) => (
                    <tr key={el.code} className="border-b border-border/50 last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="px-5 py-2.5 font-mono text-xs text-muted-foreground">{el.code}</td>
                      <td className="px-5 py-2.5">
                        <div className="font-medium text-foreground text-sm">{el.name}</div>
                        <div className="text-xs text-muted-foreground">{el.nameEn}</div>
                      </td>
                      <td className="px-5 py-2.5 text-right font-semibold text-primary text-xs">{el.credits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <p className="text-sm text-blue-800 font-medium mb-1">หมายเหตุ</p>
          <p className="text-sm text-blue-700 leading-relaxed">
            ข้อมูลรายวิชาจากหลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ หลักสูตรใหม่ พ.ศ. 2567
            (รหัสหลักสูตร: T20232157105484) รายวิชาศึกษาทั่วไปเป็นไปตามประกาศมหาวิทยาลัยสวนดุสิต
          </p>
        </div>
      </div>
    </>
  );
}
