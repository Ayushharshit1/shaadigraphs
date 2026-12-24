import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FILMS } from "@/data/shaadigraphs";
import { FilmTheaterInline } from "@/components/films/FilmTheaterInline";

export function generateStaticParams() {
  return FILMS.map((film) => ({ slug: film.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const film = FILMS.find((f) => f.slug === slug);
  if (!film) return { title: "Film Not Found" };

  return {
    title: film.title,
    description: film.synopsis,
    alternates: { canonical: `/films/${film.slug}` },
    openGraph: {
      title: `${film.title} | SHAADIGRAPHS`,
      description: film.synopsis,
      images: [{ url: film.thumbnail, alt: film.title }],
    },
  };
}

async function FilmDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const film = FILMS.find((f) => f.slug === slug);
  if (!film) notFound();

  const related = FILMS.filter((f) => f.slug !== film.slug).slice(0, 3);

  const videoObjectSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: film.title,
    description: film.synopsis,
    thumbnailUrl: `https://shaadigraphs.in${film.thumbnail}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${film.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${film.youtubeId}`,
    publisher: {
      "@type": "Organization",
      name: "SHAADIGRAPHS",
      url: "https://shaadigraphs.in",
    },
  };

  return (
    <div className="bg-[#0B0B0B] text-[#F8F5EF] pt-28 sm:pt-36 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoObjectSchema) }}
      />

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-14">
        <Link
          href="/films"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C5A46D] hover:text-[#F8F5EF] transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Wedding Films</span>
        </Link>

        <div className="mt-6">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
            {film.category} • {film.location}
            {film.dateLabel ? ` • ${film.dateLabel}` : ""}
          </p>
          <h1 className="display-section mt-2 font-light">{film.title}</h1>
          <p className="mt-4 text-sm sm:text-base text-[#A6A6A6] max-w-2xl leading-relaxed">
            {film.synopsis}
          </p>
        </div>

        {/* Interactive Theater Player */}
        <div className="mt-10">
          <FilmTheaterInline film={film} />
        </div>

        {/* Story & Booking Actions */}
        <div className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            {film.storySlug && (
              <Link
                href={`/stories/${film.storySlug}`}
                className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-[#C5A46D]/60 text-xs uppercase tracking-[0.2em] text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#0B0B0B] transition-colors"
              >
                <span>Read Wedding Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-[#F8F5EF] hover:bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] transition-colors"
            >
              <span>Book Your Wedding Film</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <a
            href={`https://www.youtube.com/watch?v=${film.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs uppercase tracking-[0.2em] text-[#A6A6A6] hover:text-[#C5A46D] min-h-[44px] inline-flex items-center"
          >
            Watch on YouTube &rarr;
          </a>
        </div>

        {/* More Films */}
        <div className="mt-20 pt-14 border-t border-white/10">
          <h2 className="font-editorial text-3xl text-[#F8F5EF]">
            More Films From Our Archive
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/films/${item.slug}`}
                className="group border border-white/10 bg-[#171717]/50 hover:border-[#C5A46D]/50 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1280px) 380px, (min-width: 768px) 30vw, 92vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    {item.location}
                  </p>
                  <h3 className="font-editorial text-xl text-[#F8F5EF] mt-1">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FilmDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[100svh] bg-[#0B0B0B] text-[#A6A6A6] pt-36 pb-24 flex items-center justify-center text-sm">
          Loading wedding film…
        </div>
      }
    >
      <FilmDetailContent params={params} />
    </Suspense>
  );
}
