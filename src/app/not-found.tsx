import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex-1 bg-[#FAFAFA] text-[#191919] flex items-center justify-center px-5 py-24">
      <div className="max-w-xl text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#CA3931] font-medium">
          404 — Frame Not Found
        </p>
        <h1 className="display-section mt-3 font-light">
          This Chapter Could Not Be Located
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#737373] leading-relaxed">
          The page you are looking for may have moved or been archived. Explore
          our recent wedding films, stories, or return to the studio home.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 min-h-[46px] px-7 rounded-full bg-[#CA3931] hover:bg-[#B22E27] text-white text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return Home</span>
          </Link>
          <Link
            href="/films"
            className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full border border-black/20 hover:border-[#191919] text-xs uppercase tracking-[0.18em] text-[#191919] transition-colors"
          >
            <span>Watch Films</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
