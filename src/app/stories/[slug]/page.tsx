import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { FILMS, PHOTOS, STORIES } from "@/data/shaadigraphs";
import { FilmTheaterInline } from "@/components/films/FilmTheaterInline";
import { StoryGalleryClient } from "@/components/stories/StoryGalleryClient";
import { ShareButton } from "@/components/ui/ShareButton";

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) return { title: "Story Not Found" };

  return {
    title: `${story.couple} — ${story.headline}`,
    description: story.excerpt,
    alternates: { canonical: `/stories/${story.slug}` },
    openGraph: {
      title: `${story.couple} | SHAADIGRAPHS`,
      description: story.excerpt,
      images: [{ url: story.heroImage, alt: story.headline }],
    },
  };
}

async function StoryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = STORIES.find((s) => s.slug === slug);
  if (!story) notFound();

  const film = story.filmSlug
    ? FILMS.find((f) => f.slug === story.filmSlug)
    : undefined;
  const galleryPhotos = PHOTOS.filter((p) =>
    story.galleryPhotoIds.includes(p.id)
  );
  const relatedStories = STORIES.filter((s) => s.slug !== story.slug).slice(
    0,
    3
  );

  return (
    <article className="bg-[#0B0B0B] text-[#F8F5EF]">
      {/* Full-Width Hero Photograph */}
      <section className="relative min-h-[68svh] flex flex-col justify-end pt-10 pb-12 sm:pb-16 overflow-hidden">
        <Image
          src={story.heroImage}
          alt={story.headline}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1024px) calc(100vw - 196px), 100vw"
          style={{ objectPosition: story.heroObjectPosition || "50% 35%" }}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/45 to-[#0B0B0B]/40" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#E8DFD2] hover:text-[#C5A46D] mb-6 min-h-[44px]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Wedding Stories</span>
          </Link>

          <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
            {story.category} • {story.location}
            {story.dateLabel ? ` • ${story.dateLabel}` : ""}
          </p>
          <h1 className="display-hero mt-2 font-light">{story.couple}</h1>
          <p className="font-editorial italic text-2xl sm:text-3xl text-[#E8DFD2] mt-2">
            {story.headline}
          </p>
        </div>
      </section>

      {/* Authentic Editorial Narrative */}
      <section className="bg-[#F8F5EF] text-[#141311] py-16 sm:py-24">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#141311]/15">
            <span className="text-xs uppercase tracking-[0.24em] text-[#8F7040]">
              {story.region} • {story.location}
            </span>
            <ShareButton title={`${story.couple} | SHAADIGRAPHS`} />
          </div>

          <div className="mt-8 space-y-6">
            {story.narrative.map((para, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-editorial text-2xl sm:text-3xl text-[#141311] leading-snug"
                    : "text-sm sm:text-base text-[#5C574F] leading-relaxed"
                }
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Wedding Film */}
      {film && (
        <section className="bg-[#0B0B0B] py-16 sm:py-24 border-t border-white/10">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Featured Film
            </p>
            <h2 className="display-sub mt-2 mb-8 font-light">{film.title}</h2>
            <FilmTheaterInline film={film} />
          </div>
        </section>
      )}

      {/* Curated Gallery */}
      {galleryPhotos.length > 0 && (
        <section className="bg-[#0B0B0B] py-16 sm:py-24 border-t border-white/10">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A46D]">
              Curated Frames
            </p>
            <h2 className="display-sub mt-2 mb-10 font-light">
              Moments From {story.couple}&apos;s Chapter
            </h2>
            <StoryGalleryClient photos={galleryPhotos} />
          </div>
        </section>
      )}

      {/* Related Stories & Booking CTA */}
      <section className="bg-[#171717] py-16 sm:py-24 border-t border-white/10">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A46D]">
                Continue Exploring
              </p>
              <h2 className="display-sub mt-2 font-light">
                More Wedding Stories
              </h2>
            </div>
            <Link
              href="/enquire"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 rounded-full bg-[#C5A46D] text-[#0B0B0B] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#E8DFD2] transition-colors w-fit"
            >
              <span>Book Your Wedding</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedStories.map((rel) => (
              <Link
                key={rel.slug}
                href={`/stories/${rel.slug}`}
                className="group border border-white/10 bg-[#0B0B0B] hover:border-[#C5A46D]/50 transition-colors overflow-hidden"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={rel.heroImage}
                    alt={rel.couple}
                    fill
                    sizes="(min-width: 1440px) 430px, (min-width: 768px) 30vw, 92vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#C5A46D]">
                    {rel.location}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#F8F5EF] mt-1">
                    {rel.couple}
                  </h3>
                  <p className="text-xs text-[#A6A6A6] mt-1">{rel.headline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

export default function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-[80svh] bg-[#FAFAFA] text-[#737373] py-24 flex items-center justify-center text-sm">
          Loading wedding story…
        </div>
      }
    >
      <StoryDetailContent params={params} />
    </Suspense>
  );
}
