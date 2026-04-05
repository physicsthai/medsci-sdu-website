import PageHeader from "@/components/PageHeader";
import { Download, FileText, File } from "lucide-react";

const documentCategories = [
  {
    category: "แบบฟอร์มสำหรับนักศึกษา",
    categoryEn: "Student Forms",
    documents: [
      { name: "แบบฟอร์มขอลาป่วย/ลากิจ", name_en: "Sick/Personal Leave Form", format: "PDF", size: "TODO KB" },
      { name: "แบบฟอร์มขอลาพักการศึกษา", name_en: "Leave of Absence Form", format: "PDF", size: "TODO KB" },
      { name: "แบบฟอร์มขอใบรับรองการเป็นนักศึกษา", name_en: "Enrollment Certificate Request", format: "PDF", size: "TODO KB" },
      { name: "แบบฟอร์มขอเปลี่ยนแผนการเรียน", name_en: "Study Plan Change Form", format: "PDF", size: "TODO KB" },
      { name: "แบบฟอร์มคำร้องทั่วไป", name_en: "General Petition Form", format: "PDF", size: "TODO KB" },
    ],
  },
  {
    category: "แบบฟอร์มการฝึกปฏิบัติงาน",
    categoryEn: "Practicum Forms",
    documents: [
      { name: "แบบบันทึกการฝึกปฏิบัติงาน", name_en: "Practicum Log Book", format: "PDF", size: "TODO KB" },
      { name: "แบบประเมินการฝึกปฏิบัติงาน", name_en: "Practicum Evaluation Form", format: "PDF", size: "TODO KB" },
      { name: "แบบฟอร์มขอสถานที่ฝึกปฏิบัติงาน", name_en: "Training Site Request Form", format: "PDF", size: "TODO KB" },
      { name: "หนังสือรับรองการฝึกปฏิบัติงาน", name_en: "Practicum Certificate Template", format: "PDF", size: "TODO KB" },
    ],
  },
  {
    category: "เอกสารวิจัยและโครงงาน",
    categoryEn: "Research & Project Documents",
    documents: [
      { name: "รูปแบบการเขียนโครงร่างวิจัย", name_en: "Research Proposal Template", format: "DOCX", size: "TODO KB" },
      { name: "รูปแบบรายงานโครงงานสมบูรณ์", name_en: "Final Project Report Template", format: "DOCX", size: "TODO KB" },
      { name: "แบบฟอร์มขอจริยธรรมการวิจัย", name_en: "Ethics Approval Form", format: "PDF", size: "TODO KB" },
    ],
  },
  {
    category: "เอกสารวิชาการ",
    categoryEn: "Academic Documents",
    documents: [
      { name: "มคอ.2 / TQF2 หลักสูตรวิทยาศาสตร์การแพทย์", name_en: "TQF2 Medical Science Program", format: "PDF", size: "TODO KB" },
      { name: "คู่มือนักศึกษา", name_en: "Student Handbook", format: "PDF", size: "TODO KB" },
      { name: "ปฏิทินการศึกษา 2567-2568", name_en: "Academic Calendar 2024-2025", format: "PDF", size: "TODO KB" },
      { name: "ข้อบังคับการศึกษาระดับปริญญาตรี", name_en: "Undergraduate Education Regulations", format: "PDF", size: "TODO KB" },
    ],
  },
];

const formatColors: Record<string, string> = {
  PDF: "bg-red-50 text-red-700",
  DOCX: "bg-blue-50 text-blue-700",
  XLSX: "bg-green-50 text-green-700",
};

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        title="เอกสารและแบบฟอร์ม"
        titleEn="Documents & Forms"
        subtitle="ดาวน์โหลดแบบฟอร์มและเอกสารสำหรับนักศึกษาและบุคลากร"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "เอกสาร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Notice */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8 text-sm text-amber-700">
          <strong>หมายเหตุ:</strong> ไฟล์เอกสารในรายการเป็นตัวอย่าง กรุณาอัพโหลดไฟล์จริงและอัพเดตลิงก์ดาวน์โหลด
          <span className="italic block mt-1">TODO: Upload actual documents and update download links</span>
        </div>

        <div className="space-y-8">
          {documentCategories.map((cat) => (
            <section key={cat.category}>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="w-5 h-5 text-primary" />
                <div>
                  <h2 className="text-xl font-bold text-primary">{cat.category}</h2>
                  <p className="text-xs text-muted-foreground">{cat.categoryEn}</p>
                </div>
              </div>

              <div className="bg-white border border-border rounded-xl divide-y divide-border/50">
                {cat.documents.map((doc, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between px-6 py-4 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <File className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-medium text-sm text-foreground truncate">{doc.name}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{doc.name_en}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 flex-shrink-0 ml-4">
                      <span className={`text-xs px-2 py-0.5 rounded font-medium ${formatColors[doc.format] || "bg-gray-100 text-gray-700"}`}>
                        {doc.format}
                      </span>
                      <span className="text-xs text-muted-foreground hidden sm:block">{doc.size}</span>
                      <button
                        className="flex items-center gap-1.5 text-xs text-primary font-medium hover:text-primary/70 transition-colors border border-primary/20 rounded-lg px-3 py-1.5 hover:bg-primary/5"
                        aria-label={`ดาวน์โหลด ${doc.name}`}
                      >
                        <Download className="w-3.5 h-3.5" />
                        ดาวน์โหลด
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Additional info */}
        <div className="mt-10 bg-muted/40 rounded-2xl p-8 text-center">
          <h2 className="font-bold text-primary text-xl mb-2">ไม่พบเอกสารที่ต้องการ?</h2>
          <p className="text-muted-foreground text-sm mb-5">
            หากไม่พบเอกสารที่ต้องการ กรุณาติดต่อสำนักงานสาขาวิชาโดยตรง
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-sm"
          >
            ติดต่อสอบถาม
          </a>
        </div>
      </div>
    </>
  );
}
