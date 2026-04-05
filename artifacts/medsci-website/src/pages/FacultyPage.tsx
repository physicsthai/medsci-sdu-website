import PageHeader from "@/components/PageHeader";
import { BookOpen, GraduationCap } from "lucide-react";

const programFaculty = [
  {
    name: "ผศ.ยุทธนา พิมพ์ทองงาม",
    nameEn: "Asst.Prof. Yutthana Pimthongngam",
    position: "อาจารย์ผู้รับผิดชอบหลักสูตร",
    positionEn: "Program Committee",
    field: "สาขาวิชาฟิสิกส์",
    education: [
      "ปร.ด. (วิศวกรรมทางการแพทย์) มหาวิทยาลัยธรรมศาสตร์",
      "วท.ม. (เทคโนโลยีเซรามิก) จุฬาลงกรณ์มหาวิทยาลัย",
      "วท.บ. (ฟิสิกส์) มหาวิทยาลัยเกษตรศาสตร์",
    ],
  },
  {
    name: "ผศ.ยุวรัตน์ พจน์พิศุทธิพงศ์",
    nameEn: "Asst.Prof. Yuwarat Potpisuttipong",
    position: "อาจารย์ผู้รับผิดชอบหลักสูตร",
    positionEn: "Program Committee",
    field: "สาขาวิชาชีวภาพ",
    education: [
      "ปร.ด. (ชีวภาพการแพทย์) มหาวิทยาลัยศรีนครินทรวิโรฒ",
      "วท.ม. (การจัดการทรัพยากรชีวภาพ) มจธ.",
      "วท.บ. (จุลชีววิทยา) มหาวิทยาลัยศรีนครินทรวิโรฒ",
    ],
  },
  {
    name: "ผศ.นาฏลดา อ่อนวิมล",
    nameEn: "Asst.Prof. Natlada Onwimon",
    position: "อาจารย์ผู้รับผิดชอบหลักสูตร",
    positionEn: "Program Committee",
    field: "สาขาวิชาจุลชีววิทยา",
    education: [
      "ปร.ด. (เวชศาสตร์เขตร้อน) มหาวิทยาลัยมหิดล",
      "วท.ม. (จุลชีววิทยา) มหาวิทยาลัยเกษตรศาสตร์",
      "วท.บ. (ชีววิทยา) มหาวิทยาลัยรามคำแหง",
    ],
  },
  {
    name: "ผศ.ศรีสุดา สมัยใหม่",
    nameEn: "Asst.Prof. Srisuda Samaimai",
    position: "อาจารย์ผู้รับผิดชอบหลักสูตร",
    positionEn: "Program Committee",
    field: "สาขาวิชาเทคโนโลยีชีวภาพ",
    education: [
      "ปร.ด. (จุลชีววิทยา) มหาวิทยาลัยเกษตรศาสตร์",
      "วท.ม. (จุลชีววิทยา) มหาวิทยาลัยเกษตรศาสตร์",
      "วท.บ. (สัตวศาสตร์) มทร. (บางพระ)",
    ],
  },
  {
    name: "ผศ.ปิยาภรณ์ วรานุสันติกูล",
    nameEn: "Asst.Prof. Piyaporn Waranusantikul",
    position: "อาจารย์ผู้รับผิดชอบหลักสูตร",
    positionEn: "Program Committee",
    field: "สาขาวิชาชีววิทยา",
    education: [
      "ปร.ด. (ชีววิทยา) หลักสูตรนานาชาติ มหาวิทยาลัยมหิดล",
      "วท.ม. (ชีววิทยาสิ่งแวดล้อม) หลักสูตรนานาชาติ มหาวิทยาลัยมหิดล",
      "วท.บ. (วิทยาศาสตร์อนามัยสิ่งแวดล้อม) มหาวิทยาลัยมหิดล",
    ],
  },
  {
    name: "ผศ.ศิริพร ฉิมพลี",
    nameEn: "Asst.Prof. Siriporn Chimplee",
    position: "อาจารย์ประจำหลักสูตร",
    positionEn: "Program Faculty",
    field: "สาขาวิชาวิทยาการคอมพิวเตอร์",
    education: [
      "Ph.D. (Computer Science) Universiti Teknologi Malaysia",
      "วท.ม. (สถิติประยุกต์) สถาบันบัณฑิตพัฒนบริหารศาสตร์",
      "พย.บ. (พยาบาลศาสตร์) วิทยาลัยพยาบาลเกื้อการุณย์",
    ],
  },
];

const instructors = [
  {
    name: "ผศ.ศยามพงษ์ พงษ์ดำ",
    nameEn: "Asst.Prof. Sayampong Pongdam",
    field: "สาขาวิชาเทคโนโลยีชีวภาพ",
    education: "Ph.D. (Biochemistry) Liverpool John Moores University, UK",
  },
  {
    name: "อ.วันดี สิริธนา",
    nameEn: "Wandee Sirithana",
    field: "เคมี",
    education: "ปร.ด. (เคมี) มหาวิทยาลัยเกษตรศาสตร์",
  },
  {
    name: "ผศ.ปฏิญญา สุขวงศ์",
    nameEn: "Asst.Prof. Patinya Sukhwong",
    field: "สาขาวิชาวิทยาศาสตร์สิ่งแวดล้อม",
    education: "ปร.ด. (พิษวิทยา) มหาวิทยาลัยมหิดล",
  },
  {
    name: "อ.สุวิทย์ นำภาว์",
    nameEn: "Suwit Namphaw",
    field: "สุขศาสตร์อุตสาหกรรม",
    education: "วท.ม. (สุขศาสตร์อุตสาหกรรมและความปลอดภัย) มหาวิทยาลัยมหิดล",
  },
  {
    name: "ผศ.สุภาภรณ์ สมไพบูลย์",
    nameEn: "Asst.Prof. Supaporn Sompaiboon",
    field: "สาขาวิชาการจัดการ",
    education: "วท.ด. (ธุรกิจเทคโนโลยีและการจัดการนวัตกรรม) จุฬาลงกรณ์มหาวิทยาลัย",
  },
  {
    name: "ผศ.กฤษณพร ประสิทธิ์วิเศษ",
    nameEn: "Asst.Prof. Kritsanaporn Prasitwised",
    field: "สาขาวิชานิเทศศาสตร์",
    education: "นศ.ด. (นิเทศศาสตร์) มหาวิทยาลัยธุรกิจบัณฑิตย์",
  },
  {
    name: "อ.เปมิกา สนิทพจน์",
    nameEn: "Pemika Sanitpot",
    field: "อาชญาวิทยาและการบริหารงานยุติธรรม",
    education: "ปร.ด. (อาชญาวิทยาและการบริหารงานยุติธรรมและสังคม) มหาวิทยาลัยมหิดล",
  },
];

function getInitial(name: string): string {
  const parts = name.replace(/ผศ\.|รศ\.|ศ\.|ดร\.|อ\./g, "").trim().split(" ");
  return parts[0]?.charAt(0) || "?";
}

export default function FacultyPage() {
  return (
    <>
      <PageHeader
        title="บุคลากร"
        titleEn="Academic Staff & Faculty"
        subtitle="คณาจารย์ผู้รับผิดชอบหลักสูตรและอาจารย์ผู้สอน สาขาวิชาวิทยาศาสตร์การแพทย์"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "บุคลากร" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">อาจารย์ผู้รับผิดชอบหลักสูตรและอาจารย์ประจำหลักสูตร</h2>
          <p className="text-sm text-muted-foreground mb-6">Program Committee & Program Faculty</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programFaculty.map((person) => (
              <div key={person.name} className="bg-white rounded-xl border border-border overflow-hidden card-hover">
                <div className="h-40 bg-gradient-to-br from-primary/10 to-accent flex items-center justify-center">
                  <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center">
                    <span className="text-primary text-2xl font-bold">{getInitial(person.name)}</span>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-foreground text-base leading-tight">{person.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 mb-2">{person.nameEn}</p>

                  <div className="inline-block bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-full font-medium mb-3">
                    {person.position}
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <BookOpen className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed font-medium text-foreground">{person.field}</span>
                    </div>
                    <div className="flex items-start gap-2 text-muted-foreground">
                      <GraduationCap className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                      <div className="space-y-0.5">
                        {person.education.map((edu, i) => (
                          <div key={i} className="leading-relaxed">{edu}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-primary mb-2">อาจารย์ผู้สอน</h2>
          <p className="text-sm text-muted-foreground mb-6">Instructors</p>

          <div className="bg-white border border-border rounded-xl divide-y divide-border/50">
            {instructors.map((person) => (
              <div key={person.name} className="flex items-start gap-4 px-6 py-5">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary text-sm font-bold">{getInitial(person.name)}</span>
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-sm text-foreground">{person.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{person.nameEn}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    <span className="font-medium text-foreground/80">{person.field}</span>
                    <span className="mx-1.5">·</span>
                    {person.education}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 text-sm text-blue-700">
          ข้อมูลบุคลากรจากเอกสารหลักสูตร มคอ.2 (OBE2) หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ พ.ศ. 2567
        </div>
      </div>
    </>
  );
}
