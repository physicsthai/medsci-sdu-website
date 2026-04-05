import PageHeader from "@/components/PageHeader";
import { BookOpen, Clock, ChevronDown } from "lucide-react";
import { useState } from "react";

const years = [
  {
    year: "ชั้นปีที่ 1",
    yearEn: "Year 1",
    credits: 34,
    subjects: [
      { code: "GEN1101", name: "ภาษาไทยเพื่อการสื่อสาร", credits: 3, type: "วิชาศึกษาทั่วไป" },
      { code: "GEN1201", name: "ภาษาอังกฤษ 1", credits: 3, type: "วิชาศึกษาทั่วไป" },
      { code: "GEN1301", name: "คณิตศาสตร์และสถิติ", credits: 3, type: "วิชาศึกษาทั่วไป" },
      { code: "MED1101", name: "ชีววิทยาเซลล์และโมเลกุล", credits: 3, type: "วิชาแกน" },
      { code: "MED1102", name: "เคมีสำหรับวิทยาศาสตร์การแพทย์", credits: 3, type: "วิชาแกน" },
      { code: "MED1103", name: "สรีรวิทยา", credits: 3, type: "วิชาแกน" },
      { code: "MED1104", name: "กายวิภาคศาสตร์", credits: 3, type: "วิชาแกน" },
    ],
  },
  {
    year: "ชั้นปีที่ 2",
    yearEn: "Year 2",
    credits: 34,
    subjects: [
      { code: "MED2101", name: "จุลชีววิทยาทางการแพทย์", credits: 3, type: "วิชาเอก" },
      { code: "MED2102", name: "วิทยาภูมิคุ้มกัน", credits: 3, type: "วิชาเอก" },
      { code: "MED2103", name: "ชีวเคมีทางการแพทย์", credits: 3, type: "วิชาเอก" },
      { code: "MED2104", name: "เวชศาสตร์ชันสูตร", credits: 3, type: "วิชาเอก" },
      { code: "MED2105", name: "พยาธิวิทยา", credits: 3, type: "วิชาเอก" },
      { code: "MED2106", name: "เภสัชวิทยาเบื้องต้น", credits: 3, type: "วิชาเอก" },
      { code: "MED2201", name: "ปฏิบัติการจุลชีววิทยา", credits: 2, type: "ปฏิบัติการ" },
    ],
  },
  {
    year: "ชั้นปีที่ 3",
    yearEn: "Year 3",
    credits: 32,
    subjects: [
      { code: "MED3101", name: "เวชศาสตร์ห้องปฏิบัติการ 1", credits: 3, type: "วิชาเอก" },
      { code: "MED3102", name: "โลหิตวิทยา", credits: 3, type: "วิชาเอก" },
      { code: "MED3103", name: "เคมีคลินิก", credits: 3, type: "วิชาเอก" },
      { code: "MED3104", name: "การธนาคารเลือด", credits: 3, type: "วิชาเอก" },
      { code: "MED3105", name: "ปรสิตวิทยาทางการแพทย์", credits: 3, type: "วิชาเอก" },
      { code: "MED3201", name: "ระเบียบวิธีวิจัยทางวิทยาศาสตร์การแพทย์", credits: 3, type: "วิชาเอก" },
    ],
  },
  {
    year: "ชั้นปีที่ 4",
    yearEn: "Year 4",
    credits: 30,
    subjects: [
      { code: "MED4101", name: "เวชศาสตร์ห้องปฏิบัติการ 2", credits: 3, type: "วิชาเอก" },
      { code: "MED4201", name: "การฝึกปฏิบัติงานวิชาชีพ 1", credits: 6, type: "ฝึกปฏิบัติ" },
      { code: "MED4202", name: "การฝึกปฏิบัติงานวิชาชีพ 2", credits: 6, type: "ฝึกปฏิบัติ" },
      { code: "MED4301", name: "สัมมนาวิทยาศาสตร์การแพทย์", credits: 3, type: "วิชาเอก" },
      { code: "MED4401", name: "โครงงานวิทยาศาสตร์การแพทย์", credits: 6, type: "วิจัย" },
    ],
  },
];

const typeColors: Record<string, string> = {
  "วิชาศึกษาทั่วไป": "bg-blue-50 text-blue-700",
  "วิชาแกน": "bg-emerald-50 text-emerald-700",
  "วิชาเอก": "bg-purple-50 text-purple-700",
  "ปฏิบัติการ": "bg-amber-50 text-amber-700",
  "ฝึกปฏิบัติ": "bg-orange-50 text-orange-700",
  "วิจัย": "bg-rose-50 text-rose-700",
};

function YearAccordion({ year }: { year: typeof years[0] }) {
  const [open, setOpen] = useState(false);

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
            <div className="font-semibold text-primary text-lg">{year.credits}</div>
            <div className="text-xs text-muted-foreground">หน่วยกิต</div>
          </div>
          <ChevronDown className={`w-5 h-5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`} />
        </div>
      </button>

      {open && (
        <div className="border-t border-border bg-muted/20">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs">รหัสวิชา</th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs">ชื่อวิชา</th>
                  <th className="text-left px-5 py-3 font-semibold text-muted-foreground text-xs">ประเภท</th>
                  <th className="text-right px-5 py-3 font-semibold text-muted-foreground text-xs">หน่วยกิต</th>
                </tr>
              </thead>
              <tbody>
                {year.subjects.map((sub) => (
                  <tr key={sub.code} className="border-b border-border/50 last:border-0 hover:bg-white transition-colors">
                    <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{sub.code}</td>
                    <td className="px-5 py-3 font-medium text-foreground">{sub.name}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeColors[sub.type] || "bg-gray-100 text-gray-700"}`}>
                        {sub.type}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right font-semibold text-primary">{sub.credits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function CurriculumPage() {
  return (
    <>
      <PageHeader
        title="หลักสูตร"
        titleEn="Curriculum / Program Structure"
        subtitle="โครงสร้างหลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "หลักสูตร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Summary */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: "หน่วยกิตรวม", value: "130", sub: "Total Credits" },
            { label: "ระยะเวลา", value: "4 ปี", sub: "Duration" },
            { label: "วิชาศึกษาทั่วไป", value: "30", sub: "General Education" },
            { label: "วิชาเฉพาะ", value: "97", sub: "Major Courses" },
          ].map((s) => (
            <div key={s.label} className="bg-white border border-border rounded-xl p-5 text-center">
              <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
              <div className="text-sm font-medium text-foreground">{s.label}</div>
              <div className="text-xs text-muted-foreground">{s.sub}</div>
            </div>
          ))}
        </section>

        {/* Credit structure */}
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
                  { th: "หมวดวิชาศึกษาทั่วไป", en: "General Education", credits: 30 },
                  { th: "หมวดวิชาเฉพาะ", en: "Major Courses", credits: 97 },
                  { th: "  — วิชาแกน", en: "Core Courses", credits: 15 },
                  { th: "  — วิชาเอกบังคับ", en: "Required Major", credits: 60 },
                  { th: "  — วิชาเอกเลือก", en: "Elective Major", credits: 12 },
                  { th: "  — วิชาฝึกปฏิบัติ", en: "Practicum", credits: 10 },
                  { th: "หมวดวิชาเลือกเสรี", en: "Free Electives", credits: 6 },
                ].map((row, i) => (
                  <tr key={i} className={`border-b border-border/50 ${i % 2 === 0 ? "bg-white" : "bg-muted/20"} ${row.th.startsWith("  ") ? "text-muted-foreground" : "font-medium"}`}>
                    <td className="px-6 py-3">{row.th}</td>
                    <td className="px-6 py-3 text-muted-foreground">{row.en}</td>
                    <td className="px-6 py-3 text-right font-semibold text-primary">{row.credits}</td>
                  </tr>
                ))}
                <tr className="bg-primary/10 font-bold">
                  <td className="px-6 py-4 text-primary">รวมทั้งสิ้น</td>
                  <td className="px-6 py-4 text-primary">Total</td>
                  <td className="px-6 py-4 text-right text-primary text-lg">130</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Year by year */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Clock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-primary">แผนการศึกษาตามชั้นปี</h2>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            คลิกที่ชั้นปีเพื่อดูรายวิชา / Click to expand each year
          </p>
          <div className="space-y-3">
            {years.map((year) => (
              <YearAccordion key={year.year} year={year} />
            ))}
          </div>
        </section>

        {/* Note */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
          <p className="text-sm text-amber-800 font-medium mb-1">หมายเหตุ</p>
          <p className="text-sm text-amber-700 leading-relaxed">
            รายวิชาที่แสดงเป็นตัวอย่างเพื่อการแสดงผล กรุณาตรวจสอบหลักสูตรฉบับสมบูรณ์จากงานทะเบียน
            หรือติดต่อสอบถามที่ภาควิชาโดยตรง
          </p>
          <p className="text-xs text-amber-600 mt-2 italic">
            TODO: นำเข้าข้อมูลหลักสูตรฉบับสมบูรณ์จาก TQF/มคอ. 2
          </p>
        </div>
      </div>
    </>
  );
}
