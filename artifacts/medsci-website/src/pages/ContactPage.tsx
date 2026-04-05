import PageHeader from "@/components/PageHeader";
import { Phone, Mail, MapPin, Clock, ExternalLink, Facebook } from "lucide-react";
import FacebookFeed from "@/components/FacebookFeed";
import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        title="ติดต่อเรา"
        titleEn="Contact Us"
        subtitle="ช่องทางการติดต่อสาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต"
        breadcrumbs={[{ label: "หน้าหลัก", href: "/" }, { label: "ติดต่อเรา" }]}
      />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-5">
            <div className="bg-white border border-border rounded-xl p-6">
              <h2 className="font-bold text-primary text-lg mb-5">ข้อมูลติดต่อ</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm text-foreground mb-1">ที่อยู่</div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      สาขาวิชาวิทยาศาสตร์การแพทย์<br />
                      คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยสวนดุสิต<br />
                      228-228/1-3 ถนนสิรินธร แขวงบางบำหรุ<br />
                      เขตบางพลัด กรุงเทพมหานคร 10700
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm text-foreground mb-1">โทรศัพท์</div>
                    <a href="tel:+6624239427" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      0-2423-9427
                    </a>
                    <p className="text-xs text-muted-foreground mt-0.5">โทรสาร 0-2423-9419</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm text-foreground mb-1">อีเมล</div>
                    <a href="mailto:medsci@dusit.ac.th" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      medsci@dusit.ac.th
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-medium text-sm text-foreground mb-1">เวลาทำการ</div>
                    <p className="text-sm text-muted-foreground">
                      วันจันทร์ – ศุกร์<br />
                      08:30 – 16:30 น.
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">ปิดทำการวันเสาร์ – อาทิตย์ และวันหยุดนักขัตฤกษ์</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social / Links */}
            <div className="bg-white border border-border rounded-xl p-6">
              <h3 className="font-bold text-primary mb-4">ช่องทางอื่น ๆ</h3>
              <div className="space-y-3">
                <a
                  href="https://www.facebook.com/MedSciSDU/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                  Facebook: MedSciSDU
                </a>
                <a
                  href="https://www.dusit.ac.th"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  เว็บไซต์มหาวิทยาลัยสวนดุสิต
                </a>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white border border-border rounded-xl p-5">
              <h3 className="font-bold text-primary mb-3">แผนที่</h3>
              <div className="bg-muted rounded-lg h-36 flex items-center justify-center text-sm text-muted-foreground">
                <div className="text-center">
                  <MapPin className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                  <p>TODO: Embed Google Maps</p>
                  <a
                    href="https://maps.google.com/?q=228+ถนนสิรินธร+แขวงบางบำหรุ+เขตบางพลัด+กรุงเทพมหานคร"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-xs mt-1 block"
                  >
                    เปิดใน Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form + Facebook Feed */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white border border-border rounded-xl p-8">
              <h2 className="font-bold text-primary text-xl mb-6">ส่งข้อความถึงเรา</h2>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-foreground text-lg mb-2">ส่งข้อความสำเร็จ</h3>
                  <p className="text-muted-foreground text-sm">
                    ขอบคุณที่ติดต่อเรา เราจะตอบกลับภายใน 1-2 วันทำการ
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                    className="mt-6 text-primary text-sm font-medium hover:underline"
                  >
                    ส่งข้อความอีกครั้ง
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                        ชื่อ-นามสกุล <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        placeholder="กรอกชื่อ-นามสกุล"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                        อีเมล <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      หัวข้อ <span className="text-destructive">*</span>
                    </label>
                    <select
                      id="subject"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                    >
                      <option value="">เลือกหัวข้อ</option>
                      <option>สอบถามข้อมูลหลักสูตร</option>
                      <option>สอบถามการรับสมัคร</option>
                      <option>สอบถามทุนการศึกษา</option>
                      <option>ข้อร้องเรียน/ข้อเสนอแนะ</option>
                      <option>อื่น ๆ</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      ข้อความ <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors resize-none"
                      placeholder="กรอกข้อความที่ต้องการสอบถาม"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30"
                  >
                    ส่งข้อความ
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    ข้อมูลของท่านจะถูกใช้เพื่อตอบคำถามเท่านั้น และจะไม่ถูกเปิดเผยต่อบุคคลที่สาม
                  </p>
                </form>
              )}
            </div>

            <div className="bg-white border border-border rounded-xl p-8">
              <h2 className="font-bold text-primary text-xl mb-4">ข่าวสารจาก Facebook</h2>
              <p className="text-sm text-muted-foreground mb-4">ติดตามข่าวสารล่าสุดจากเพจ MedSci SDU</p>
              <FacebookFeed width={480} height={500} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
