import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex-1 bg-[#0B0B0B] text-[#F8F5EF] flex items-center justify-center px-5 py-32">
      <div className="max-w-xl text-center">
        <p className="text-[11px] uppercase tracking-[0.34em] text-[#C5A46D]">
          404 — Frame Not Found
        </p>
        <h1 className="display-section mt-4 font-light">
          This Chapter Could Not Be Located
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#A6A6A6] leading-relaxed">
          The page you are looking for may have moved or been archived. Explore
          our recent wedding films, stories, or return to the studio home.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[48px] px-7 rounded-full bg-[#F8F5EF] text-[#0B0B0B] hover:bg-[#C5A46D] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/films"
            className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/25 hover:border-[#C5A46D] text-xs uppercase tracking-[0.2em] text-[#F8F5EF] hover:text-[#C5A46D] transition-colors"
          >
            <span>Watch Films</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
