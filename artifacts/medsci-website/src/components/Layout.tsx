import { useState, useEffect, useCallback } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, Facebook, ArrowUp, Search, Calendar } from "lucide-react";
import logoImg from "@assets/SDU_full_1775446336246.jpg";

const navItems = [
  { label: "หน้าแรก", href: "/" },
  {
    label: "เกี่ยวกับ",
    href: "/about",
    children: [
      { label: "ประวัติหลักสูตร", href: "/about" },
      { label: "บุคลากร", href: "/faculty" },
      { label: "ประกันคุณภาพ (AUN-QA)", href: "/quality-assurance" },
    ],
  },
  {
    label: "หลักสูตร",
    href: "/curriculum",
    children: [
      { label: "โครงสร้างหลักสูตร", href: "/curriculum" },
      { label: "คุณสมบัติผู้สมัคร", href: "/admissions" },
    ],
  },
  { label: "ข่าวสาร", href: "/news" },
  { label: "กิจกรรม", href: "/gallery" },
  { label: "บุคลากร", href: "/faculty" },
  { label: "ติดต่อเรา", href: "/contact" },
];

const LineSvg = ({ size = 16 }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 5.81 2 10.5c0 4.08 3.42 7.5 8.05 8.28.31.07.74.21.85.49.1.25.06.64.03.89l-.14.84c-.04.25-.2.97.85.53s5.64-3.32 7.7-5.69C21.34 13.63 22 12.13 22 10.5 22 5.81 17.52 2 12 2z"/></svg>
);
const YoutubeSvg = ({ size = 16 }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.55 15.5V8.5l6.27 3.5-6.27 3.5z"/></svg>
);
const InstagramSvg = ({ size = 16 }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
);
const TiktokSvg = ({ size = 16 }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.11V9.01a6.27 6.27 0 00-.79-.05A6.34 6.34 0 003.15 15.3a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.18 8.18 0 004.76 1.52V7.12a4.82 4.82 0 01-1-.43z"/></svg>
);

function getThaiDate() {
  const days = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];
  const months = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
  const now = new Date();
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear() + 543}, ${days[now.getDay()]}`;
}

const SocialIcons = ({ size = 16, color = "text-[#b0b0c0]" }: { size?: number; color?: string }) => {
  const s = { width: size, height: size };
  return (
    <div className="flex items-center gap-3">
      <a href="https://www.facebook.com/MedSciSDU/" target="_blank" rel="noopener noreferrer" className={`${color} hover:text-white transition-colors duration-200`} aria-label="Facebook">
        <Facebook style={s} />
      </a>
      <a href="https://line.me" target="_blank" rel="noopener noreferrer" className={`${color} hover:text-white transition-colors duration-200`} aria-label="Line">
        <LineSvg size={size} />
      </a>
      <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className={`${color} hover:text-white transition-colors duration-200`} aria-label="YouTube">
        <YoutubeSvg size={size} />
      </a>
      <a href="#" className={`${color} hover:text-white transition-colors duration-200`} aria-label="Instagram">
        <InstagramSvg size={size} />
      </a>
      <a href="#" className={`${color} hover:text-white transition-colors duration-200`} aria-label="TikTok">
        <TiktokSvg size={size} />
      </a>
    </div>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      setShowScrollTop(window.scrollY > 300);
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

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const scrollToTop = useCallback(() => window.scrollTo({ top: 0, behavior: "smooth" }), []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* LAYER 1: TOP BAR */}
      <div className="hidden md:block" style={{ background: "#1a1a2e", height: 40 }}>
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#b0b0c0] text-[13px]">
            <Calendar className="w-4 h-4" />
            <span>{getThaiDate()}</span>
          </div>
          <SocialIcons size={16} />
        </div>
      </div>

      {/* LAYER 2: HEADER / LOGO AREA */}
      <div className="bg-white dark:bg-[#1a1a2e] border-b border-[#eee] dark:border-[#2a2a3e]">
        <div className="max-w-[1200px] mx-auto px-4 py-5 flex justify-center items-center gap-4">
          <img
            src={logoImg}
            alt="Medical Sciences SDU Logo"
            className="h-[70px] md:h-[70px] h-[50px] object-contain flex-shrink-0"
          />
          <div>
            <div className="text-sm text-[#666] dark:text-[#999]">หลักสูตรวิทยาศาสตรบัณฑิต</div>
            <div className="text-xl font-bold text-[#1a1a2e] dark:text-white">สาขาวิชาวิทยาศาสตร์การแพทย์</div>
          </div>
        </div>
      </div>

      {/* LAYER 3: NAVIGATION BAR */}
      <nav
        className={`sticky top-0 z-50 transition-shadow duration-300 ${scrolled ? "shadow-[0_2px_8px_rgba(0,0,0,0.15)]" : ""}`}
        style={{ background: "#0d6e6e", height: 50 }}
      >
        <div className="max-w-[1200px] mx-auto px-4 h-full flex items-center justify-between">
          <button
            className="lg:hidden text-white p-1"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden lg:flex items-center h-full">
            {navItems.map((item) => (
              <div
                key={item.href}
                className="relative h-full"
                onMouseEnter={() => item.children && setOpenDropdown(item.href)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-[18px] h-full text-[15px] font-medium tracking-[0.3px] text-white transition-colors duration-200 ${
                    location === item.href || (item.children && item.children.some(c => c.href === location))
                      ? "border-b-[3px] border-white"
                      : "hover:bg-white/10"
                  }`}
                  style={{ lineHeight: "50px" }}
                >
                  {item.label}
                  {item.children && <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === item.href ? "rotate-180" : ""}`} />}
                </Link>

                {item.children && openDropdown === item.href && (
                  <div
                    className="absolute top-full left-0 w-56 bg-white shadow-[0_4px_16px_rgba(0,0,0,0.12)] py-2 z-50"
                    style={{ borderRadius: "0 0 6px 6px", animation: "slideDown 0.2s ease" }}
                  >
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`block px-5 py-2.5 text-sm transition-colors duration-200 ${
                          location === child.href
                            ? "text-[#0d6e6e] bg-[#f0fafa] font-semibold"
                            : "text-[#333] hover:bg-[#f5f5f5]"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 text-white hover:bg-white/10 rounded transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link href="/admissions" className="btn-red hidden sm:inline-flex text-sm">
              สมัครเรียน
            </Link>
          </div>
        </div>

        {searchOpen && (
          <div className="bg-white dark:bg-[#1a1a2e] border-b border-[#eee] dark:border-[#333] animate-fade-down">
            <div className="max-w-[1200px] mx-auto px-4 py-3">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#999]" />
                <input
                  type="search"
                  placeholder="ค้นหาข้อมูล..."
                  className="w-full pl-10 pr-4 py-2.5 bg-[#f5f5f5] dark:bg-[#222] border border-[#ddd] dark:border-[#444] text-sm focus:outline-none focus:ring-2 focus:ring-[#0d6e6e]/30 focus:border-[#0d6e6e] rounded"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* MOBILE SIDEBAR */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[9999] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute top-0 left-0 w-[280px] h-full overflow-y-auto" style={{ background: "#1a1a2e" }}>
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <span className="text-white font-bold text-lg">เมนู</span>
              <button onClick={() => setMobileOpen(false)} className="text-white p-1" aria-label="Close menu">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-5 py-4 text-[15px] font-medium border-b border-white/10 transition-colors ${
                      location === item.href ? "text-[#0d6e6e] bg-white/5" : "text-white hover:text-[#0d6e6e]"
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="bg-black/20">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-8 py-3 text-sm text-white/70 hover:text-[#0d6e6e] border-b border-white/5 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="p-4">
                <Link href="/admissions" className="btn-red block text-center w-full" onClick={() => setMobileOpen(false)}>
                  สมัครเรียน
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1" id="main-content">
        {children}
      </main>

      {/* FOOTER */}
      <footer style={{ background: "#1a1a2e" }} className="text-[#a0a0b8]">
        <div className="max-w-[1200px] mx-auto px-4 pt-12 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImg} alt="Logo" className="h-[50px] object-contain" />
              </div>
              <p className="text-sm leading-[1.7]">
                หลักสูตรวิทยาศาสตรบัณฑิต สาขาวิชาวิทยาศาสตร์การแพทย์ คณะวิทยาศาสตร์และเทคโนโลยี มหาวิทยาลัยสวนดุสิต มุ่งผลิตบัณฑิตที่มีคุณภาพด้านวิทยาศาสตร์สุขภาพ
              </p>
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mb-4 relative pb-3">
                Quick Links
                <span className="absolute bottom-0 left-0 w-[30px] h-[3px] bg-[#0d6e6e]"></span>
              </h3>
              <ul className="space-y-1.5">
                {[
                  { label: "สมัครเรียน", href: "/admissions" },
                  { label: "หลักสูตร", href: "/curriculum" },
                  { label: "กิจกรรม", href: "/gallery" },
                  { label: "ผลงานวิจัย", href: "/research" },
                  { label: "ติดต่อเรา", href: "/contact" },
                  { label: "ประกันคุณภาพ", href: "/quality-assurance" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm hover:text-white transition-colors duration-200">
                      › {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mb-4 relative pb-3">
                ข่าวล่าสุด
                <span className="absolute bottom-0 left-0 w-[30px] h-[3px] bg-[#0d6e6e]"></span>
              </h3>
              <div className="space-y-3">
                {[
                  { title: "เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2569", date: "8 เม.ย. 2569" },
                  { title: "พิธีรับเสื้อกาวน์นักศึกษา MedSci รุ่นที่ 5", date: "1 มี.ค. 2569" },
                  { title: "ผลงานวิจัยได้รับรางวัลระดับชาติ", date: "15 ก.พ. 2569" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <img src={[
                      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=70&h=50&fit=crop",
                      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=70&h=50&fit=crop",
                      "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=70&h=50&fit=crop",
                    ][i]} alt={item.title} className="w-[70px] h-[50px] object-cover rounded flex-shrink-0" loading="lazy" />
                    <div>
                      <p className="text-[13px] text-white line-clamp-2 leading-tight">{item.title}</p>
                      <p className="text-[11px] text-[#888] mt-1">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-white text-lg font-bold mb-4 relative pb-3">
                ติดต่อเรา
                <span className="absolute bottom-0 left-0 w-[30px] h-[3px] bg-[#0d6e6e]"></span>
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#0d6e6e] flex-shrink-0" />
                  <span>228/2-3 ถ.สิรินธร แขวงบางบำหรุ เขตบางพลัด กรุงเทพฯ 10700</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#0d6e6e] flex-shrink-0" />
                  <a href="tel:+6624239401" className="hover:text-white transition-colors">02-423-9401</a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#0d6e6e] flex-shrink-0" />
                  <a href="mailto:medsci@dusit.ac.th" className="hover:text-white transition-colors">medsci@dusit.ac.th</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div style={{ background: "#12121f" }} className="py-4">
          <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[13px] text-[#666]">
              © {new Date().getFullYear() + 543} หลักสูตรวิทยาศาสตร์การแพทย์ มหาวิทยาลัยสวนดุสิต
            </p>
            <SocialIcons size={14} color="text-[#666]" />
            <p className="text-[13px] text-[#666]">Powered by MedSci Dusit</p>
          </div>
        </div>
      </footer>

      {/* BACK TO TOP */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full flex items-center justify-center text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300 ${
          showScrollTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
        style={{ background: "#0d6e6e" }}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </div>
  );
}
