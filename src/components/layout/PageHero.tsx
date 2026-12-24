import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  theme?: "dark" | "ivory";
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  theme = "dark",
}: PageHeroProps) {
  const isIvory = theme === "ivory";

  return (
    <section
      className={`pt-8 sm:pt-12 pb-10 sm:pb-14 px-4 sm:px-6 lg:px-10 border-b ${
        isIvory
          ? "bg-[#F4F1EB] text-[#191919] border-black/10"
          : "bg-[#FAFAFA] text-[#191919] border-black/10"
      }`}
    >
      <div className="mx-auto max-w-[1380px]">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="text-[#737373] hover:text-[#191919] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[#CA3931] font-medium">
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && (
                    <ChevronRight className="w-3 h-3 opacity-45" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
          {eyebrow}
        </p>
        <h1 className="display-section mt-2 font-light max-w-4xl text-[#191919]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 text-sm sm:text-base max-w-2xl leading-relaxed text-[#737373]">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
