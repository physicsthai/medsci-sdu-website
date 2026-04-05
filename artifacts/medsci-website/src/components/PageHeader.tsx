interface PageHeaderProps {
  title: string;
  titleEn?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHeader({ title, titleEn, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="bg-primary text-white py-12 md:py-16">
      <div className="container mx-auto px-4">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-2 text-xs text-white/60">
              {breadcrumbs.map((crumb, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span>/</span>}
                  {crumb.href ? (
                    <a href={crumb.href} className="hover:text-white/90 transition-colors">
                      {crumb.label}
                    </a>
                  ) : (
                    <span className="text-white/80">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {titleEn && (
          <p className="text-white/60 text-sm mt-1">{titleEn}</p>
        )}
        {subtitle && (
          <p className="text-white/80 mt-3 text-lg max-w-2xl leading-relaxed">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
