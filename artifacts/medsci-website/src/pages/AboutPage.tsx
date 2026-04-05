import PageHeader from "@/components/PageHeader";
import { CheckCircle2, Target, Heart, Lightbulb, Briefcase } from "lucide-react";

const objectives = [
  "มีความสามารถในการปฏิบัติการ วิเคราะห์ วิจัย และบูรณาการความรู้ทางวิทยาศาสตร์และเทคโนโลยีเพื่อร่วมวิจัยในงานด้านสุขภาพ การแพทย์ และสาธารณสุข",
  "มีความรู้ด้านวิทยาศาสตร์ และคิดคำนวณทางคณิตศาสตร์ ที่สามารถนำไปใช้ในงานด้านสุขภาพและการแพทย์",
  "มีทักษะในการใช้ภาษาไทยและภาษาอังกฤษเพื่อถ่ายทอดองค์ความรู้ทางด้านวิทยาศาสตร์การแพทย์",
  "มีความรู้และทักษะด้านปัญญาประดิษฐ์และเทคโนโลยีดิจิทัลสามารถนำไปประยุกต์ใช้ในงานด้านสุขภาพและการแพทย์",
  "มีความสามารถในการประยุกต์ใช้ชีวสารสนเทศและสารสนเทศสุขภาพสำหรับงานด้านสุขภาพและการแพทย์",
  "มีความรู้ด้านธุรกิจและกฎหมายเพื่อปฏิบัติงานด้านสุขภาพและการแพทย์",
  "มีความคิดริเริ่มสร้างสรรค์ และสามารถแก้ไขปัญหาด้านสุขภาพและการแพทย์",
  "มีคุณลักษณะบัณฑิตมหาวิทยาลัยสวนดุสิต มีจริยธรรม และมีภาวะผู้นำ",
];

const plos = [
  { code: "PLO 1", text: "อธิบาย แนวคิด ทฤษฎี ทางด้านวิทยาศาสตร์การแพทย์ได้" },
  { code: "PLO 2", text: "ใช้เครื่องมือพื้นฐานด้านวิทยาศาสตร์การแพทย์ในการตรวจวิเคราะห์ตัวอย่างทางการแพทย์และสาธารณสุขได้" },
  { code: "PLO 3", text: "ถ่ายทอดองค์ความรู้ทางด้านวิทยาศาสตร์การแพทย์โดยใช้ทักษะภาษาไทยและภาษาอังกฤษได้" },
  { code: "PLO 4", text: "ประยุกต์ใช้ปัญญาประดิษฐ์และเทคโนโลยีดิจิทัลในงานด้านสุขภาพและการแพทย์ได้" },
  { code: "PLO 5", text: "ประยุกต์ใช้ชีวสารสนเทศและสารสนเทศสุขภาพในงานด้านสุขภาพและการแพทย์ได้" },
  { code: "PLO 6", text: "ประยุกต์ใช้ความรู้ด้านธุรกิจและกฎหมายเพื่อปฏิบัติงานด้านสุขภาพและการแพทย์ได้" },
  { code: "PLO 7", text: "คิดวิเคราะห์อย่างมีวิจารณญาณ และใช้ทักษะในการแก้ปัญหาด้านสุขภาพและการแพทย์ได้" },
  { code: "PLO 8", text: "บูรณาการความรู้ด้านวิทยาศาสตร์การแพทย์เพื่อร่วมวิจัยด้านสุขภาพ การแพทย์ และสาธารณสุขได้" },
  { code: "PLO 9", text: "แสดงออกถึงคุณลักษณะบัณฑิตมหาวิทยาลัยสวนดุสิต มีจริยธรรม มีความคิดริเริ่มสร้างสรรค์ และมีภาวะผู้นำ" },
];

const careers = [
  { title: "นักวิทยาศาสตร์การแพทย์", titleEn: "Medical Scientist" },
  { title: "นักเทคโนโลยีเครื่องมือแพทย์", titleEn: "Medical Device Technologist" },
  { title: "นักวิทยาศาสตร์สารสนเทศสุขภาพ", titleEn: "Health Informatics Scientist" },
  { title: "ผู้ช่วยวิจัยด้านวิทยาศาสตร์การแพทย์", titleEn: "Medical Sciences Research Assistant" },
  { title: "นักวิชาการด้านสุขภาพ", titleEn: "Health Academic Officer" },
  { title: "ผู้ประกอบการ/ผู้แทนจำหน่ายเครื่องมือและผลิตภัณฑ์ทางการแพทย์", titleEn: "Medical Equipment Entrepreneur / Sales Representative" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="เกี่ยวกับหลักสูตร"
        titleEn="About the Program"
        subtitle="สาขาวิชาวิทยาศาสตร์การแพทย์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยสวนดุสิต"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "เกี่ยวกับหลักสูตร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <section className="mb-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div>
              <h2 className="text-2xl font-bold text-primary mb-4">ประวัติและความเป็นมา</h2>
              <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
                <p>
                  หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
                  เป็น<strong>หลักสูตรใหม่ พ.ศ. 2567</strong> ที่พัฒนาขึ้นตามแนวทางของแผนพัฒนาเศรษฐกิจและสังคมแห่งชาติ
                  ฉบับที่ 13 และแผนยุทธศาสตร์ชาติระยะ 20 ปี (ด้านสาธารณสุข)
                </p>
                <p>
                  หลักสูตรมุ่งผลิตบุคลากรด้านวิทยาศาสตร์การแพทย์ ให้มีความรู้ มีทักษะพื้นฐานทางด้านวิทยาศาสตร์การแพทย์
                  และสามารถประยุกต์ใช้องค์ความรู้ในการปฏิบัติการ วิเคราะห์ และวิจัย พร้อมทั้งส่งเสริมการเป็นผู้ประกอบการ
                  ควบคู่กับการใช้เทคโนโลยีสมัยใหม่ เช่น ปัญญาประดิษฐ์ และวิทยาการข้อมูล
                </p>
                <p>
                  สภามหาวิทยาลัยอนุมัติหลักสูตรในการประชุมครั้งที่ 2/2566 เมื่อวันที่ 27 ตุลาคม พ.ศ. 2566
                  เริ่มใช้ในภาคการศึกษาที่ 1 ปีการศึกษา 2567 เป็นต้นไป
                </p>
              </div>
            </div>
            <div className="bg-accent rounded-2xl p-6">
              <h3 className="font-semibold text-primary mb-4">ข้อมูลหลักสูตร</h3>
              <dl className="space-y-3 text-sm">
                {[
                  { label: "รหัสหลักสูตร", value: "T20232157105484" },
                  { label: "ชื่อหลักสูตร (ภาษาไทย)", value: "หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์" },
                  { label: "ชื่อหลักสูตร (ภาษาอังกฤษ)", value: "Bachelor of Science Program in Medical Sciences" },
                  { label: "ชื่อปริญญา (ภาษาไทย)", value: "วิทยาศาสตรบัณฑิต (วิทยาศาสตร์การแพทย์)" },
                  { label: "อักษรย่อ", value: "วท.บ. (วิทยาศาสตร์การแพทย์) / B.Sc. (Medical Sciences)" },
                  { label: "รูปแบบ", value: "หลักสูตรปริญญาตรีทางวิชาการ หลักสูตร 4 ปี" },
                  { label: "ระบบการศึกษา", value: "ระบบทวิภาค (2 ภาคเรียน/ปี)" },
                  { label: "จำนวนหน่วยกิตรวม", value: "126 หน่วยกิต" },
                  { label: "คณะ", value: "คณะวิทยาศาสตร์และเทคโนโลยี" },
                  { label: "สถานภาพ", value: "หลักสูตรใหม่ พ.ศ. 2567" },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <dt className="text-muted-foreground text-xs">{item.label}</dt>
                    <dd className="font-medium text-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="mb-14">
          <div className="bg-gradient-to-br from-primary to-primary/90 rounded-2xl p-8 text-center text-white">
            <Heart className="w-10 h-10 mx-auto mb-4 text-secondary" />
            <h2 className="text-xl font-bold mb-2">ปรัชญาของหลักสูตร</h2>
            <p className="text-xs text-white/60 mb-4">Philosophy</p>
            <p className="text-lg leading-relaxed max-w-2xl mx-auto">
              "บัณฑิตมีความสามารถด้านปฏิบัติการ วิเคราะห์ วิจัย และบูรณาการความรู้ด้านวิทยาศาสตร์การแพทย์และปัญญาประดิษฐ์ เพื่อประกอบอาชีพได้อย่างมีจริยธรรม"
            </p>
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-2">วัตถุประสงค์ของหลักสูตร</h2>
          <p className="text-muted-foreground text-sm mb-6">Program Objectives</p>
          <div className="space-y-3">
            {objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-border">
                <div className="flex-shrink-0 w-7 h-7 bg-primary/10 text-primary rounded-full flex items-center justify-center text-xs font-bold">{i + 1}</div>
                <span className="text-sm text-foreground leading-relaxed">{obj}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold text-primary mb-2">ผลลัพธ์การเรียนรู้ของหลักสูตร (PLOs)</h2>
          <p className="text-muted-foreground text-sm mb-6">Program-Level Learning Outcomes</p>
          <div className="space-y-3">
            {plos.map((plo) => (
              <div key={plo.code} className="flex items-start gap-3 p-4 bg-white rounded-lg border border-border">
                <span className="flex-shrink-0 bg-secondary text-primary text-xs font-bold px-2.5 py-1 rounded-full">{plo.code}</span>
                <span className="text-sm text-foreground leading-relaxed">{plo.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-14">
          <div className="flex items-center gap-3 mb-6">
            <Briefcase className="w-6 h-6 text-primary" />
            <div>
              <h2 className="text-2xl font-bold text-primary">อาชีพที่สามารถประกอบได้</h2>
              <p className="text-muted-foreground text-sm">Career Opportunities</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {careers.map((career) => (
              <div key={career.title} className="bg-white rounded-xl border border-border p-5 card-hover">
                <Lightbulb className="w-5 h-5 text-secondary mb-3" />
                <h3 className="font-semibold text-foreground text-sm mb-1">{career.title}</h3>
                <p className="text-xs text-muted-foreground">{career.titleEn}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-muted/40 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-primary mb-4">การรับรองหลักสูตร</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            หลักสูตรพัฒนาขึ้นตามประกาศคณะกรรมการมาตรฐานการอุดมศึกษา เรื่อง เกณฑ์มาตรฐานหลักสูตรระดับปริญญาตรี พ.ศ. 2565
            และมาตรฐานกำหนดตำแหน่งวิชาการสายงานวิทยาศาสตร์การแพทย์ สำนักงานคณะกรรมการข้าราชการพลเรือน (ก.พ.)
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            ได้รับการเห็นชอบจากคณะกรรมการประจำคณะวิทยาศาสตร์และเทคโนโลยี คณะอนุกรรมการกลั่นกรองหลักสูตร
            สภาวิชาการ และสภามหาวิทยาลัย ตามลำดับ
          </p>
        </section>
      </div>
    </>
  );
}
