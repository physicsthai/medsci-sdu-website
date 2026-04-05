import { useState, useEffect } from "react";
import { Facebook, ExternalLink, ArrowRight, MessageCircle, ImageIcon, Newspaper } from "lucide-react";

interface FacebookFeedProps {
  width?: number;
  height?: number;
  tabs?: string;
  showFacepile?: boolean;
  smallHeader?: boolean;
}

const recentPosts = [
  {
    date: "มีนาคม 2568",
    text: "เปิดรับสมัครนักศึกษาใหม่ หลักสูตร วท.บ. วิทยาศาสตร์การแพทย์ ปีการศึกษา 2568",
    type: "announcement",
  },
  {
    date: "กุมภาพันธ์ 2568",
    text: "กิจกรรมค่ายวิทยาศาสตร์การแพทย์ MedSci Camp ครั้งที่ 1",
    type: "activity",
  },
  {
    date: "มกราคม 2568",
    text: "นักศึกษาชั้นปีที่ 3 เข้าศึกษาดูงาน ณ โรงพยาบาลและห้องปฏิบัติการทางการแพทย์",
    type: "activity",
  },
];

export default function FacebookFeed({
  width = 500,
  height = 600,
}: FacebookFeedProps) {
  const [showFallback, setShowFallback] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFallback(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="bg-white border border-border rounded-xl overflow-hidden"
      style={{ maxWidth: width }}
    >
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center flex-shrink-0">
          <Facebook className="w-5 h-5 text-blue-600" />
        </div>
        <div className="text-white">
          <div className="font-bold text-sm">MedSci SDU</div>
          <div className="text-white/70 text-xs">สาขาวิชาวิทยาศาสตร์การแพทย์ ม.สวนดุสิต</div>
        </div>
        <a
          href="https://www.facebook.com/MedSciSDU/"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
        >
          ถูกใจ <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {!showFallback && (
        <div className="p-8 text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">กำลังโหลดโพสต์...</p>
        </div>
      )}

      {showFallback && (
        <div className="divide-y divide-border/50">
          {recentPosts.map((post, i) => (
            <div key={i} className="p-4 hover:bg-muted/30 transition-colors">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  {post.type === "announcement" ? (
                    <Newspaper className="w-4 h-4 text-blue-600" />
                  ) : (
                    <ImageIcon className="w-4 h-4 text-blue-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-xs text-foreground">MedSci SDU</span>
                    <span className="text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">{post.text}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="p-5 text-center bg-muted/20">
            <a
              href="https://www.facebook.com/MedSciSDU/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              <Facebook className="w-4 h-4" />
              ดูโพสต์ทั้งหมดบน Facebook
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <p className="text-xs text-muted-foreground mt-3 flex items-center justify-center gap-1">
              <MessageCircle className="w-3 h-3" />
              ติดตามเพจเพื่อรับข่าวสารล่าสุด
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
