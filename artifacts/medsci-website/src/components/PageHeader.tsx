interface PageHeaderProps {
  title: string;
  titleEn?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export default function PageHeader({ title, titleEn, subtitle, breadcrumbs }: PageHeaderProps) {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 geometric-pattern" />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gold/5 translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/3 -translate-x-1/4 translate-y-1/4" />

      <div className="relative text-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          {breadcrumbs && (
            <nav aria-label="Breadcrumb" className="mb-5 animate-fade-in">
              <ol className="flex items-center gap-2 text-xs text-white/50">
                {breadcrumbs.map((crumb, i) => (
                  <li key={i} className="flex items-center gap-2">
                    {i > 0 && <span className="text-white/30">/</span>}
                    {crumb.href ? (
                      <a href={crumb.href} className="hover:text-gold transition-colors duration-200">
                        {crumb.label}
                      </a>
                    ) : (
                      <span className="text-white/70">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight animate-fade-up">
            {title}
          </h1>
          {titleEn && (
            <p className="text-gold/70 text-sm mt-2 animate-fade-up" style={{ animationDelay: "0.1s" }}>
              {titleEn}
            </p>
          )}
          {subtitle && (
            <p className="text-white/75 mt-4 text-lg max-w-2xl leading-relaxed animate-fade-up" style={{ animationDelay: "0.15s" }}>
              {subtitle}
            </p>
          )}
          <div className="mt-6 w-16 h-1 bg-gradient-to-r from-gold to-gold-light rounded-full animate-fade-in" style={{ animationDelay: "0.3s" }} />
        </div>
      </div>
    </div>
  );
}
