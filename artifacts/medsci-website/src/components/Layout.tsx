import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook } from "lucide-react";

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
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-navy-dark text-white/80 text-xs py-1.5 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="tel:+6624239427" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
              <span>0-2423-9427</span>
            </a>
            <a href="mailto:medsci@dusit.ac.th" className="flex items-center gap-1.5 hover:text-white transition-colors">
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

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-md" : "bg-white border-b border-border"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/90 transition-colors">
                <span className="text-white font-bold text-sm leading-none">
                  วท
                </span>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm font-bold text-primary leading-tight">
                  สาขาวิชาวิทยาศาสตร์การแพทย์
                </div>
                <div className="text-xs text-muted-foreground">
                  Medical Science · Dusit University
                </div>
              </div>
            </Link>

            {/* Desktop Nav */}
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
                    className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                      location === item.href
                        ? "text-primary bg-accent"
                        : "text-foreground/75 hover:text-primary hover:bg-accent/60"
                    }`}
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3 h-3" />}
                  </Link>

                  {item.children && openDropdown === item.href && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-border py-1 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-accent/60 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-md text-foreground/70 hover:text-primary hover:bg-accent/60 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <nav className="container mx-auto px-4 py-3 flex flex-col gap-1" role="navigation" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                      location === item.href
                        ? "text-primary bg-accent"
                        : "text-foreground/75 hover:text-primary hover:bg-accent/60"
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
                    <div className="ml-4 mt-1 flex flex-col gap-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-2 rounded-md text-sm text-foreground/65 hover:text-primary hover:bg-accent/40 transition-colors"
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
        )}
      </header>

      {/* Main content */}
      <main className="flex-1" id="main-content">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-navy-dark text-white mt-16">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-secondary rounded flex items-center justify-center">
                  <span className="text-primary font-bold text-xs">วท</span>
                </div>
                <span className="font-semibold text-white">วิทยาศาสตร์การแพทย์</span>
              </div>
              <p className="text-sm text-white/65 leading-relaxed">
                สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
                มุ่งผลิตบัณฑิตที่มีความรู้ความสามารถทางวิทยาศาสตร์สุขภาพ
              </p>
              <p className="text-xs text-white/45 mt-2">
                Medical Science Program · Dusit University
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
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
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 hover:text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                บริการ
              </h3>
              <ul className="space-y-2">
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
                      className="text-sm text-white/65 hover:text-secondary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
                ติดต่อ
              </h3>
              <ul className="space-y-3 text-sm text-white/65">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-secondary flex-shrink-0" />
                  <span>228-228/1-3 ถนนสิรินธร แขวงบางบำหรุ เขตบางพลัด กรุงเทพมหานคร 10700</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                  <a href="tel:+6624239427" className="hover:text-secondary transition-colors">
                    0-2423-9427
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                  <a href="mailto:medsci@dusit.ac.th" className="hover:text-secondary transition-colors">
                    medsci@dusit.ac.th
                  </a>
                </li>
              </ul>
              <div className="flex items-center gap-3 mt-4">
                <a
                  href="https://www.facebook.com/MedSciSDU/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-secondary hover:text-primary transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://www.dusit.ac.th"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/50 hover:text-secondary transition-colors"
                >
                  dusit.ac.th
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} สาขาวิชาวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
            </p>
            <p className="text-xs text-white/40">
              Medical Science Program · Dusit University · medsci.dusit.ac.th
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
