import { Link } from "wouter";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  titleEn?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHeader({ title, titleEn, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div style={{ background: "#0d6e6e" }} className="text-white">
      <div className="max-w-[1200px] mx-auto px-4 py-8 md:py-12">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1 text-xs text-white/50 flex-wrap">
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-1">
                  {i > 0 && <ChevronRight className="w-3 h-3 text-white/30" />}
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-white transition-colors">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-white/70">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight">
          {title}
        </h1>
        {titleEn && (
          <p className="text-white/70 text-sm mt-1.5 font-medium">{titleEn}</p>
        )}
        {subtitle && (
          <p className="text-white/60 mt-3 text-base max-w-2xl leading-relaxed">{subtitle}</p>
        )}
        <div className="mt-4 w-12 h-0.5 bg-white/50" />
      </div>
    </div>
  );
}
