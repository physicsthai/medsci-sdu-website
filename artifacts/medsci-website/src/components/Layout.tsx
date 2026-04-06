import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook, ArrowUp, Search, Moon, Sun } from "lucide-react";
import logoImg from "@assets/SDU-removebg-preview_1775435447762.png";

const navItems = [
  { label: "หน้าหลัก", href: "/" },
  {
    label: "เกี่ยวกับหลักสูตร",
    href: "/about",
    children: [
      { label: "เกี่ยวกับหลักสูตร", href: "/about" },
      { label: "บุคลากร", href: "/faculty" },
      { label: "ประกันคุณภาพ (AUN-QA)", href: "/quality-assurance" },
    ],
  },
  { label: "หลักสูตร", href: "/curriculum" },
  { label: "การรับสมัคร", href: "/admissions" },
  {
    label: "ข่าวและกิจกรรม",
    href: "/news",
    children: [
      { label: "ข่าวสารและประกาศ", href: "/news" },
      { label: "ภาพกิจกรรม", href: "/gallery" },
    ],
  },
  { label: "งานวิจัย", href: "/research" },
  { label: "บริการนักศึกษา", href: "/student-services" },
  { label: "เอกสาร", href: "/documents" },
  { label: "ติดต่อเรา", href: "/contact" },
];

function getThaiDate() {
  const days = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
  const months = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
  const now = new Date();
  return `วัน${days[now.getDay()]}ที่ ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear() + 543}`;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem("medsci-dark");
    if (saved === "true") {
      setDarkMode(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDark = useCallback(() => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("medsci-dark", String(next));
      return next;
    });
  }, []);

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
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-navy text-white/70 text-xs py-1.5 hidden lg:block border-b border-white/10">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <span className="text-white/50">{getThaiDate()}</span>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-gold transition-colors">เกี่ยวกับเรา</Link>
            <Link href="/admissions" className="hover:text-gold transition-colors">รับสมัคร</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">ติดต่อ</Link>
            <span className="text-white/20">|</span>
            <a href="https://www.facebook.com/MedSciSDU/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors" aria-label="Facebook">
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a href="https://line.me" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors" aria-label="Line">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.81 2 10.5c0 4.08 3.42 7.5 8.05 8.28.31.07.74.21.85.49.1.25.06.64.03.89l-.14.84c-.04.25-.2.97.85.53s5.64-3.32 7.7-5.69C21.34 13.63 22 12.13 22 10.5 22 5.81 17.52 2 12 2z"/></svg>
            </a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors" aria-label="YouTube">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.5V8.5l6.27 3.5-6.27 3.5z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-md border-b border-border"
            : "bg-card border-b border-border"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <img
                src={logoImg}
                alt="Medical Sciences SDU Logo"
                className="w-12 h-12 object-contain flex-shrink-0"
              />
              <div className="hidden sm:block">
                <div className="text-base font-extrabold text-navy dark:text-white leading-tight">
                  หลักสูตรวิทยาศาสตร์การแพทย์
                </div>
                <div className="text-[11px] text-muted-foreground">
                  Medical Sciences · Suan Dusit University
                </div>
              </div>
            </Link>

            <nav className="hidden xl:flex items-center gap-0" role="navigation" aria-label="Main navigation">
              {navItems.map((item) => (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 px-3 py-2 text-[13px] font-semibold transition-colors duration-200 border-b-2 ${
                      location === item.href || (item.children && item.children.some(c => c.href === location))
                        ? "text-gold border-gold"
                        : "text-foreground/70 border-transparent hover:text-gold hover:border-gold"
                    }`}
                  >
                    {item.label}
                    {item.children && <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${openDropdown === item.href ? "rotate-180" : ""}`} />}
                  </Link>

                  {item.children && openDropdown === item.href && (
                    <div className="absolute top-full left-0 mt-0 w-56 bg-card shadow-lg border border-border py-1 z-50 animate-fade-down">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block px-4 py-2.5 text-sm transition-colors duration-200 ${
                            location === child.href
                              ? "text-gold bg-gold/5 font-semibold"
                              : "text-foreground/70 hover:text-gold hover:bg-muted"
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

            <div className="flex items-center gap-1">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-foreground/60 hover:text-gold transition-colors"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
              <button
                onClick={toggleDark}
                className="p-2 text-foreground/60 hover:text-gold transition-colors"
                aria-label="Toggle dark mode"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
              <Link
                href="/admissions"
                className="hidden md:inline-flex btn-gold text-xs ml-2"
              >
                สมัครเรียน
              </Link>
              <button
                className="xl:hidden p-2 text-foreground/60 hover:text-gold transition-colors ml-1"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-border bg-card animate-fade-down">
            <div className="container mx-auto px-4 py-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="ค้นหาข้อมูล..."
                  className="w-full pl-10 pr-4 py-2.5 bg-muted border border-border text-sm focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}

        <div
          className={`xl:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="border-t border-border bg-card">
            <nav className="container mx-auto px-4 py-2 flex flex-col" role="navigation" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-3 py-3 text-sm font-semibold border-l-3 transition-colors duration-200 ${
                      location === item.href
                        ? "text-gold border-gold bg-gold/5"
                        : "text-foreground/70 border-transparent hover:text-gold hover:border-gold hover:bg-muted"
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 border-l-2 border-border">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground/60 hover:text-gold transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/admissions" className="btn-gold text-center mt-2 mb-2">สมัครเรียน</Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1" id="main-content">
        {children}
      </main>

      <footer className="bg-navy text-white/70 mt-12">
        <div className="container mx-auto px-4 pt-12 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImg} alt="Logo" className="w-12 h-12 object-contain" />
                <div>
                  <span className="font-bold text-white block text-sm leading-tight">วิทยาศาสตร์การแพทย์</span>
                  <span className="text-white/40 text-xs">Medical Sciences</span>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed">
                สาขาวิชาวิทยาศาสตร์การแพทย์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยสวนดุสิต
                มุ่งผลิตบัณฑิตที่มีความรู้ความสามารถทางวิทยาศาสตร์สุขภาพ
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gold uppercase tracking-widest mb-4 pb-2 border-b border-white/10">
                ลิงก์ด่วน
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "เกี่ยวกับหลักสูตร", href: "/about" },
                  { label: "หลักสูตร", href: "/curriculum" },
                  { label: "การรับสมัคร", href: "/admissions" },
                  { label: "บุคลากร", href: "/faculty" },
                  { label: "งานวิจัย", href: "/research" },
                  { label: "ประกันคุณภาพ", href: "/quality-assurance" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gold uppercase tracking-widest mb-4 pb-2 border-b border-white/10">
                หมวดหมู่
              </h3>
              <ul className="space-y-2">
                {[
                  { label: "ข่าวสารและประกาศ", href: "/news" },
                  { label: "ภาพกิจกรรม", href: "/gallery" },
                  { label: "บริการนักศึกษา", href: "/student-services" },
                  { label: "เอกสาร/แบบฟอร์ม", href: "/documents" },
                  { label: "ติดต่อเรา", href: "/contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/50 hover:text-gold transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold text-gold uppercase tracking-widest mb-4 pb-2 border-b border-white/10">
                ติดต่อเรา
              </h3>
              <ul className="space-y-3 text-sm text-white/50">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-gold flex-shrink-0" />
                  <span>228-228/1-3 ถนนสิรินธร แขวงบางบำหรุ เขตบางพลัด กรุงเทพฯ 10700</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  <a href="tel:+6624239427" className="hover:text-gold transition-colors">0-2423-9427</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  <a href="mailto:medsci@dusit.ac.th" className="hover:text-gold transition-colors">medsci@dusit.ac.th</a>
                </li>
              </ul>
              <div className="flex items-center gap-2 mt-4">
                <a href="https://www.facebook.com/MedSciSDU/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-200" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://line.me" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-200" aria-label="Line">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.81 2 10.5c0 4.08 3.42 7.5 8.05 8.28.31.07.74.21.85.49.1.25.06.64.03.89l-.14.84c-.04.25-.2.97.85.53s5.64-3.32 7.7-5.69C21.34 13.63 22 12.13 22 10.5 22 5.81 17.52 2 12 2z"/></svg>
                </a>
                <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/10 flex items-center justify-center hover:bg-gold hover:text-navy transition-all duration-200" aria-label="YouTube">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.5V8.5l6.27 3.5-6.27 3.5z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/MedSciSDU/" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <button onClick={scrollToTop} className="text-white/30 hover:text-gold transition-colors text-xs flex items-center gap-1">
                <ArrowUp className="w-3 h-3" /> กลับขึ้นบน
              </button>
            </div>
          </div>
        </div>
      </footer>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-10 h-10 bg-gold text-navy shadow-lg flex items-center justify-center transition-all duration-300 hover:bg-gold-light ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
