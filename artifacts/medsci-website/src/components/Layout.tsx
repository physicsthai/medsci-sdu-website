import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook, ArrowUp } from "lucide-react";

const navItems = [
  { label: "หน้าหลัก", labelEn: "Home", href: "/" },
  {
    label: "เกี่ยวกับหลักสูตร",
    labelEn: "About",
    href: "/about",
    children: [
      { label: "เกี่ยวกับหลักสูตร", href: "/about" },
      { label: "บุคลากร", href: "/faculty" },
      { label: "ประกันคุณภาพ (AUN-QA)", href: "/quality-assurance" },
    ],
  },
  { label: "หลักสูตร", labelEn: "Curriculum", href: "/curriculum" },
  { label: "การรับสมัคร", labelEn: "Admissions", href: "/admissions" },
  {
    label: "ข่าวและกิจกรรม",
    labelEn: "News",
    href: "/news",
    children: [
      { label: "ข่าวสารและประกาศ", href: "/news" },
      { label: "ภาพกิจกรรม", href: "/gallery" },
    ],
  },
  { label: "งานวิจัย", labelEn: "Research", href: "/research" },
  { label: "บริการนักศึกษา", labelEn: "Student Services", href: "/student-services" },
  { label: "เอกสาร", labelEn: "Documents", href: "/documents" },
  { label: "ติดต่อเรา", labelEn: "Contact", href: "/contact" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-navy-dark text-white/80 text-xs py-2 hidden md:block border-b border-white/5">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-5">
            <a href="tel:+6624239427" className="flex items-center gap-1.5 hover:text-gold transition-colors duration-200">
              <Phone className="w-3 h-3" />
              <span>0-2423-9427</span>
            </a>
            <a href="mailto:medsci@dusit.ac.th" className="flex items-center gap-1.5 hover:text-gold transition-colors duration-200">
              <Mail className="w-3 h-3" />
              <span>medsci@dusit.ac.th</span>
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3 h-3" />
            <span>คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยสวนดุสิต</span>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "glass shadow-lg border-b border-white/10"
            : "bg-white/95 border-b border-border/50"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 gradient-navy rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:scale-105">
                <span className="text-gold font-bold text-sm leading-none">
                  วท
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-navy leading-tight tracking-tight">
                  สาขาวิชาวิทยาศาสตร์การแพทย์
                </div>
                <div className="text-xs text-muted-foreground">
                  Medical Science · Dusit University
                </div>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      location === item.href
                        ? "text-navy bg-navy/5 shadow-sm"
                        : "text-foreground/70 hover:text-navy hover:bg-navy/5"
                    }`}
                  >
                    {item.label}
                    {item.children && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.href ? "rotate-180" : ""}`} />}
                  </Link>

                  {item.children && openDropdown === item.href && (
                    <div className="absolute top-full left-0 mt-1 w-52 glass rounded-xl shadow-xl border border-border/50 py-1.5 z-50 animate-fade-down">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2.5 text-sm transition-all duration-200 ${
                            location === child.href
                              ? "text-navy bg-navy/5 font-medium"
                              : "text-foreground/70 hover:text-navy hover:bg-navy/5 hover:pl-5"
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <button
              className="lg:hidden p-2 rounded-lg text-foreground/70 hover:text-navy hover:bg-navy/5 transition-all duration-200"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-border/50 bg-white/95">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-1" role="navigation" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      location === item.href
                        ? "text-navy bg-navy/5"
                        : "text-foreground/70 hover:text-navy hover:bg-navy/5"
                    }`}
                  >
                    {item.label}
                    {item.labelEn && (
                      <span className="ml-2 text-xs text-muted-foreground font-normal">
                        {item.labelEn}
                      </span>
                    )}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 flex flex-col gap-0.5 border-l-2 border-gold/30 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 rounded-lg text-sm text-foreground/60 hover:text-navy hover:bg-navy/5 transition-all duration-200"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1" id="main-content">
        {children}
      </main>

      <footer className="relative mt-16 overflow-hidden">
        <div className="absolute inset-0 gradient-navy" />
        <div className="absolute inset-0 geometric-pattern" />

        <div className="relative">
          <div className="container mx-auto px-4 pt-14 pb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 gradient-gold rounded-xl flex items-center justify-center shadow-md">
                    <span className="text-navy-dark font-bold text-sm">วท</span>
                  </div>
                  <div>
                    <span className="font-bold text-white block leading-tight">วิทยาศาสตร์การแพทย์</span>
                    <span className="text-white/40 text-xs">Medical Science</span>
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">
                  สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
                  มุ่งผลิตบัณฑิตที่มีความรู้ความสามารถทางวิทยาศาสตร์สุขภาพ
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">
                  ลิงก์ด่วน
                </h3>
                <ul className="space-y-2.5">
                  {[
                    { label: "เกี่ยวกับหลักสูตร", href: "/about" },
                    { label: "หลักสูตร", href: "/curriculum" },
                    { label: "การรับสมัคร", href: "/admissions" },
                    { label: "บุคลากร", href: "/faculty" },
                    { label: "งานวิจัย", href: "/research" },
                    { label: "ประกันคุณภาพ", href: "/quality-assurance" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/55 hover:text-gold hover:pl-1 transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">
                  บริการ
                </h3>
                <ul className="space-y-2.5">
                  {[
                    { label: "บริการนักศึกษา", href: "/student-services" },
                    { label: "ข่าวสารและประกาศ", href: "/news" },
                    { label: "ภาพกิจกรรม", href: "/gallery" },
                    { label: "เอกสาร/แบบฟอร์ม", href: "/documents" },
                    { label: "ติดต่อเรา", href: "/contact" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/55 hover:text-gold hover:pl-1 transition-all duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gold mb-5 text-sm uppercase tracking-widest">
                  ติดต่อ
                </h3>
                <ul className="space-y-3.5 text-sm text-white/55">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
                    <span>228-228/1-3 ถนนสิรินธร แขวงบางบำหรุ เขตบางพลัด กรุงเทพมหานคร 10700</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                    <a href="tel:+6624239427" className="hover:text-gold transition-colors duration-200">
                      0-2423-9427
                    </a>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                    <a href="mailto:medsci@dusit.ac.th" className="hover:text-gold transition-colors duration-200">
                      medsci@dusit.ac.th
                    </a>
                  </li>
                </ul>
                <div className="flex items-center gap-3 mt-5">
                  <a
                    href="https://www.facebook.com/MedSciSDU/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center hover:bg-gold hover:text-navy-dark transition-all duration-300 hover:scale-110"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.dusit.ac.th"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/40 hover:text-gold transition-colors duration-200"
                  >
                    dusit.ac.th
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-white/8 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-white/35">
                © {new Date().getFullYear()} สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
              </p>
              <p className="text-xs text-white/35">
                Medical Science Program · Dusit University · medsci.dusit.ac.th
              </p>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 gradient-gold rounded-xl shadow-lg flex items-center justify-center text-navy-dark transition-all duration-300 hover:scale-110 hover:shadow-xl ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
