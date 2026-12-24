"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import styles from "./story.module.css";

interface StoryScene {
  label: string;
  title: string;
  copy: string;
  src: string;
  alt: string;
  objectPosition: string;
  lightHeaderDesktop?: boolean;
}

const SCENES: StoryScene[] = [
  {
    label: "Darbhanga  /  2018",
    title: "The Beginning",
    copy: "Shaadigraphs began in Darbhanga. Today, Anand Soni and his team follow the moments that happen when a family forgets the camera is there.",
    src: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    alt: "Bride seated against a deep red wall",
    objectPosition: "50% 42%",
  },
  {
    label: "The quiet moments",
    title: "Between Rituals",
    copy: "There’s a moment just before a farewell when a hand reaches out and no one says a word. We leave room for that silence in the film.",
    src: "/images/dsc-1100-raw-emotion.jpg",
    alt: "A bride leans into a family embrace",
    objectPosition: "50% 30%",
    lightHeaderDesktop: true,
  },
  {
    label: "Mithila  /  Bihar",
    title: "Painted by Hand",
    copy: "On the wall of the kohbar, a brush traces two names among flowers and leaves. For Vikas and Archana, the wedding story was already taking shape before the ceremony began.",
    src: "/images/mithilathumb.jpg",
    alt: "Vikas and Archana’s names painted on a Mithila kohbar",
    objectPosition: "45% 48%",
  },
  {
    label: "Behind the lens",
    title: "A Second Glance",
    copy: "While one of us follows the bride, another looks back at the family watching her arrive. Put those two frames side by side and you have a conversation.",
    src: "/images/drive/1KbM1pc0urXT74CCfoGf0AaVVOvmxjlv1.jpg",
    alt: "Bridal portrait beneath a row of illuminated arches",
    objectPosition: "50% 24%",
    lightHeaderDesktop: true,
  },
  {
    label: "Darbhanga Raj  /  Rajnagar Palace",
    title: "Out on the Road",
    copy: "For Arun and Megha, we followed the light along old palace walls. What stays with us is the way they made each other laugh.",
    src: "/images/films/L_UkeBXrKoU.jpg",
    alt: "Arun and Megha laughing outdoors",
    objectPosition: "50% 42%",
  },
  {
    label: "The family archive",
    title: "Years From Now",
    copy: "One day, you’ll open the album for someone who wasn’t there. We want you to be able to point to a face and say, “That’s exactly how she smiled.”",
    src: "/images/films/BgErKhYyME8.jpg",
    alt: "A smiling bride in her red veil",
    objectPosition: "52% 28%",
  },
];

export function Story() {
  const rootRef = useRef<HTMLDivElement>(null);
  const programmaticScrollRef = useRef(false);
  const scrollTimerRef = useRef<number | null>(null);
  const [active, setActive] = useState(0);

  const scrollToScene = useCallback((idx: number, instant = false) => {
    if (idx < 0 || idx >= SCENES.length) return;
    const container = rootRef.current;
    const section = document.getElementById(`scene-${idx + 1}`);
    if (!container || !section) return;

    const hash = `#scene-${idx + 1}`;
    if (window.location.hash !== hash) {
      window.history.pushState(null, "", hash);
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    programmaticScrollRef.current = true;
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    scrollTimerRef.current = window.setTimeout(() => {
      programmaticScrollRef.current = false;
    }, instant || reducedMotion ? 80 : 700);

    setActive(idx);
    section.focus({ preventScroll: true });
    container.scrollTo({
      top: section.offsetTop,
      behavior: instant || reducedMotion ? "instant" : "smooth",
    });
  }, []);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const syncFromHash = () => {
      const match = /^#scene-([1-6])$/.exec(window.location.hash);
      const targetIdx = match ? Number(match[1]) - 1 : 0;
      const targetEl = document.getElementById(`scene-${targetIdx + 1}`);
      if (!targetEl) return;
      programmaticScrollRef.current = true;
      container.scrollTo({ top: targetEl.offsetTop, behavior: "instant" });
      setActive(targetIdx);
      window.setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 120);
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);

    const observer = new IntersectionObserver(
      (entries) => {
        if (programmaticScrollRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.scene);
            if (!Number.isNaN(idx)) {
              setActive(idx);
            }
          }
        }
      },
      { root: container, threshold: 0.55 }
    );

    container.querySelectorAll("section[data-scene]").forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const currentScene = SCENES[active];

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="region"
      aria-label="The Shaadigraphs story"
      className={styles.story}
      onKeyDown={(e) => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          scrollToScene(active + (/Down|Right/.test(e.key) ? 1 : -1));
        } else if (e.key === "Home") {
          e.preventDefault();
          scrollToScene(0);
        } else if (e.key === "End") {
          e.preventDefault();
          scrollToScene(SCENES.length - 1);
        }
      }}
    >
      {/* Top Bar: Shaadigraphs / Our story & Exit */}
      <header
        className={styles.controls}
        data-tone={currentScene.lightHeaderDesktop ? "light" : "dark"}
      >
        <Link href="/" className={styles.brand}>
          Shaadigraphs <i>/ Our story</i>
        </Link>
        <Link href="/" className={styles.exit} aria-label="Exit Our Story">
          <span>Exit</span>
          <X size={16} />
        </Link>
      </header>

      {/* Interactive Numbered Scene Navigation (Left desktop / Bottom mobile) */}
      <nav aria-label="Story scenes" className={styles.rail}>
        {SCENES.map((scene, i) => {
          const isCurrent = active === i;
          return (
            <a
              key={scene.title}
              href={`#scene-${i + 1}`}
              aria-label={`Scene ${i + 1} — ${scene.title}`}
              aria-current={isCurrent ? "step" : undefined}
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey) {
                  e.preventDefault();
                  scrollToScene(i);
                }
              }}
            >
              <span>0{i + 1}</span>
              <span className={styles.sceneLabel}>{scene.title}</span>
            </a>
          );
        })}
      </nav>

      {/* Six Individually Composed Documentary Scenes */}
      {SCENES.map((scene, i) => {
        const isSplitScene = i === 1 || i === 3;
        return (
          <section
            key={scene.title}
            id={`scene-${i + 1}`}
            data-scene={i}
            data-current={active === i}
            tabIndex={-1}
            aria-label={scene.title}
            className={styles.scene}
          >
            <div className={styles.frame}>
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes={
                  isSplitScene
                    ? "(max-width: 960px) 100vw, (max-height: 540px) 100vw, 48vw"
                    : "100vw"
                }
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : undefined}
                style={{
                  objectFit: "cover",
                  objectPosition: scene.objectPosition,
                }}
              />
            </div>

            <div className={styles.copy}>
              <small>
                Scene 0{i + 1} <span aria-hidden="true">/</span> {scene.label}
              </small>
              {i === 0 ? <h1>Shaadigraphs</h1> : <h2>{scene.title}</h2>}
              <p>{scene.copy}</p>

              {i === 3 && (
                <Link href="/team" className={styles.ctaLink}>
                  <span>Meet our crew</span>
                  <ArrowUpRight size={15} />
                </Link>
              )}

              {i === 5 && (
                <div className={styles.links}>
                  <Link href="/">Home</Link>
                  <Link href="/team">Our Crew</Link>
                  <Link href="/films">Films</Link>
                  <Link href="/enquire">
                    <span>Enquire</span>
                    <ArrowUpRight size={15} />
                  </Link>
                </div>
              )}
            </div>

            {i < SCENES.length - 1 && (
              <button
                type="button"
                className={styles.nextBtn}
                aria-label={`Next scene — ${SCENES[i + 1].title}`}
                onClick={() => scrollToScene(i + 1)}
              >
                <ArrowDown size={19} />
              </button>
            )}
          </section>
        );
      })}
    </div>
  );
}
