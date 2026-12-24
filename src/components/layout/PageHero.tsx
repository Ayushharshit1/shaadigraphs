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
      className={`pt-28 sm:pt-36 pb-12 sm:pb-16 border-b ${
        isIvory
          ? "bg-[#F8F5EF] text-[#141311] border-[#141311]/12"
          : "bg-[#0B0B0B] text-[#F8F5EF] border-white/10"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.label} className="inline-flex items-center gap-1.5">
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className={`transition-colors ${
                        isIvory
                          ? "text-[#5C574F] hover:text-[#141311]"
                          : "text-[#A6A6A6] hover:text-[#C5A46D]"
                      }`}
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        isIvory ? "text-[#8F7040]" : "text-[#C5A46D]"
                      }
                    >
                      {crumb.label}
                    </span>
                  )}
                  {!isLast && (
                    <ChevronRight className="w-3 h-3 opacity-50" />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p
          className={`text-[11px] uppercase tracking-[0.32em] ${
            isIvory ? "text-[#8F7040]" : "text-[#C5A46D]"
          }`}
        >
          {eyebrow}
        </p>
        <h1 className="display-section mt-3 font-light max-w-4xl">{title}</h1>
        {description && (
          <p
            className={`mt-4 text-sm sm:text-base max-w-2xl leading-relaxed ${
              isIvory ? "text-[#5C574F]" : "text-[#A6A6A6]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
