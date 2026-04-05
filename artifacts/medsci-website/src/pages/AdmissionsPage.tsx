import PageHeader from "@/components/PageHeader";
import { CheckCircle2, AlertCircle, Calendar, FileText, Phone, Briefcase } from "lucide-react";

const requirements = [
  "สำเร็จการศึกษาระดับมัธยมศึกษาตอนปลาย (ม.6) สายวิทย์-คณิต หรือผ่านวิชาวิทย์-คณิตพื้นฐานมาไม่น้อยกว่า 15 หน่วยกิต",
  "กรณีชาวต่างชาติ สำเร็จการศึกษาระดับ High School หรือเทียบเท่า และสามารถสื่อสารภาษาไทยได้",
  "ผ่านการคัดเลือกและเทียบโอนหน่วยกิตตามข้อบังคับมหาวิทยาลัยสวนดุสิต",
  "ไม่เป็นผู้มีความพิการทางสายตา ตาบอดสี การมองเห็น การได้ยิน การพูด และการสื่อสาร",
  "ไม่เป็นผู้ที่มีปัญหาทางจิตเวชขั้นรุนแรง และไม่เป็นโรคติดต่อร้ายแรงอันเป็นอุปสรรคต่อการศึกษาและปฏิบัติงาน",
  "มีบุคลิกภาพที่ดี และมีรูปร่างสมส่วน",
];

const documents = [
  "ใบรับรองผลการศึกษา (Transcript) ฉบับจริง",
  "สำเนาวุฒิบัตรหรือใบรับรองการจบการศึกษา",
  "สำเนาบัตรประจำตัวประชาชน",
  "สำเนาทะเบียนบ้าน",
  "รูปถ่าย 1 นิ้ว จำนวน 3 รูป (ถ่ายไม่เกิน 6 เดือน)",
  "ใบรับรองแพทย์ (ไม่เกิน 3 เดือน)",
  "หลักฐานการชำระค่าสมัคร",
];

const timeline = [
  { month: "มกราคม – กุมภาพันธ์", event: "เปิดรับสมัครรอบ TCAS 1 (Portfolio)" },
  { month: "กุมภาพันธ์ – มีนาคม", event: "เปิดรับสมัครรอบ TCAS 2 (Quota)" },
  { month: "เมษายน – พฤษภาคม", event: "เปิดรับสมัครรอบ TCAS 3 (Combined Admission)" },
  { month: "พฤษภาคม", event: "เปิดรับสมัครรอบ TCAS 4 (Direct Admission)" },
  { month: "มิถุนายน", event: "ลงทะเบียนเรียนและขึ้นทะเบียนนักศึกษาใหม่" },
  { month: "สิงหาคม", event: "เปิดภาคการศึกษา" },
];

const careers = [
  { th: "นักวิทยาศาสตร์การแพทย์", en: "Medical Scientist" },
  { th: "นักเทคโนโลยีเครื่องมือแพทย์", en: "Medical Device Technologist" },
  { th: "นักวิทยาศาสตร์สารสนเทศสุขภาพ", en: "Health Informatics Scientist" },
  { th: "ผู้ช่วยวิจัยด้านวิทยาศาสตร์การแพทย์", en: "Medical Sciences Research Assistant" },
  { th: "นักวิชาการด้านสุขภาพ", en: "Health Academic Officer" },
  { th: "ผู้ประกอบการ/ผู้แทนจำหน่ายเครื่องมือและผลิตภัณฑ์ทางการแพทย์", en: "Medical Equipment Entrepreneur / Sales Rep" },
];

const graduationReqs = [
  "มีผลการเรียนครบตามโครงสร้างหลักสูตร 126 หน่วยกิต",
  "ได้ค่าระดับคะแนนเฉลี่ยสะสม (GPA) ไม่ต่ำกว่า 2.00",
  "ผ่านการทดสอบความรู้ภาษาอังกฤษตามประกาศมหาวิทยาลัย พ.ศ. 2563",
  "บรรลุผลลัพธ์การเรียนรู้ตามที่หลักสูตรกำหนด (PLOs)",
  "ไม่มีพันธะด้านหนี้สินกับทางมหาวิทยาลัย",
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHeader
        title="การรับสมัคร"
        titleEn="Admissions"
        subtitle="ข้อมูลการรับสมัครและเกณฑ์การคัดเลือกนักศึกษาใหม่ สาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "การรับสมัคร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 mb-10 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-semibold text-blue-800 text-sm">ประกาศสำคัญ</p>
            <p className="text-blue-700 text-sm mt-1 leading-relaxed">
              กำหนดการรับสมัครและเกณฑ์ต่าง ๆ อาจมีการเปลี่ยนแปลง
              กรุณาติดตามประกาศอย่างเป็นทางการจากมหาวิทยาลัยสวนดุสิต
              หรือระบบ TCAS ที่ <a href="https://www.mytcas.com" target="_blank" rel="noopener noreferrer" className="underline font-medium">www.mytcas.com</a>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-5">คุณสมบัติผู้สมัคร</h2>
              <div className="space-y-3">
                {requirements.map((req, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-border">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground leading-relaxed">{req}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-5">เอกสารประกอบการสมัคร</h2>
              <div className="bg-white border border-border rounded-xl overflow-hidden">
                {documents.map((doc, i) => (
                  <div key={i} className={`flex items-start gap-3 p-4 ${i < documents.length - 1 ? "border-b border-border/50" : ""}`}>
                    <FileText className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{doc}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-5">กำหนดการรับสมัคร</h2>
              <div className="space-y-3">
                {timeline.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-white rounded-lg border border-border">
                    <div className="flex-shrink-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {i + 1}
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-secondary mb-1">
                        <Calendar className="w-3 h-3 inline mr-1" />
                        {item.month}
                      </div>
                      <div className="text-sm text-foreground font-medium">{item.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-5">เกณฑ์การสำเร็จการศึกษา</h2>
              <div className="space-y-3">
                {graduationReqs.map((req, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-border">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground leading-relaxed">{req}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-5">
            <div className="bg-primary text-white rounded-xl p-6">
              <h3 className="font-bold mb-4 text-lg">ข้อมูลหลักสูตร</h3>
              <div className="space-y-3">
                {[
                  { label: "ระยะเวลาศึกษา", value: "4 ปี (ทวิภาค)" },
                  { label: "หน่วยกิตรวม", value: "126 หน่วยกิต" },
                  { label: "ปริญญา", value: "วท.บ. (วิทยาศาสตร์การแพทย์)" },
                  { label: "คณะ", value: "วิทยาศาสตร์และเทคโนโลยี" },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center border-b border-white/20 pb-3 last:border-0 last:pb-0">
                    <span className="text-white/80 text-sm">{item.label}</span>
                    <span className="font-semibold text-secondary text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="w-5 h-5 text-emerald-700" />
                <h3 className="font-bold text-emerald-800">อาชีพหลังสำเร็จการศึกษา</h3>
              </div>
              <div className="space-y-2">
                {careers.map((c) => (
                  <div key={c.th} className="text-sm">
                    <div className="text-emerald-800 font-medium">{c.th}</div>
                    <div className="text-emerald-600 text-xs">{c.en}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h3 className="font-bold text-amber-800 mb-3">ทุนการศึกษา</h3>
              <p className="text-amber-700 text-sm leading-relaxed">
                มหาวิทยาลัยสวนดุสิตมีทุนการศึกษาสำหรับนักศึกษาที่มีผลการเรียนดีเด่น
                และนักศึกษาที่มีความต้องการทางการเงิน
              </p>
            </div>

            <div className="bg-white border border-border rounded-xl p-5">
              <h3 className="font-bold text-primary mb-3">ติดต่อสอบถาม</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>02-244-6000</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  งานรับสมัครนักศึกษา มหาวิทยาลัยสวนดุสิต
                  วันจันทร์-ศุกร์ เวลา 08:30-16:30 น.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-muted/40 rounded-2xl p-10">
          <h2 className="text-2xl font-bold text-primary mb-2">พร้อมสมัครแล้วหรือยัง?</h2>
          <p className="text-muted-foreground mb-6">สมัครผ่านระบบ TCAS หรือติดต่อโดยตรงที่มหาวิทยาลัย</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.mytcas.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              สมัครผ่าน TCAS
            </a>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border border-primary text-primary px-8 py-3.5 rounded-lg font-semibold hover:bg-accent transition-colors"
            >
              ติดต่อสอบถาม
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
