"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useAnimate } from "framer-motion/mini";
import { images } from "@/config/institution";
import { messages as t } from "@/messages";

const photos = ["portico", "city", "library"] as const;
const number = (n: number) => String(n).padStart(2, "0");

export function HeroGallery() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(0);
  const step = (by: number) => setIndex((i) => (i + photos.length + by) % photos.length);
  return (
    <div role="group" aria-label={t.a11y.gallery}>
      <div className="hero-photos" ref={scope}>
        {photos.map((photo, i) =>
          i === index || i === visible ? (
            <Image
              key={photo}
              src={images[photo]}
              alt={t.a11y[photo]}
              fill
              sizes="(max-width: 640px) and (max-resolution: 1.25dppx) 750px, (max-width: 900px) 100vw, 74vw"
              quality={85}
              loading="eager"
              fetchPriority={i === 0 ? "high" : "auto"}
              aria-hidden={visible !== i}
              className={i === visible ? "shown" : ""}
              onLoad={(event) => {
                if (index !== i || visible === i) return;
                const image = event.currentTarget;
                if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                  animate(image, { opacity: [0, 1] }, { duration: 0.45 });
                }
                setVisible(i);
              }}
            />
          ) : null,
        )}
      </div>
      <div className="hero-shade" />
      <Network />
      <div className="gallery-controls">
        <span className="sr-only" aria-live="polite" aria-atomic="true">
          {t.a11y[photos[visible]]}
        </span>
        <span className="gallery-index" aria-hidden>
          {number(visible + 1)}
          <span>
            <i style={{ transform: `translateX(${visible * 100}%)` }} />
          </span>
          {number(photos.length)}
        </span>
        <button
          className="icon-button circle"
          type="button"
          aria-label={t.a11y.prev}
          onClick={() => step(-1)}
        >
          <ArrowLeft size={18} aria-hidden />
        </button>
        <button
          className="icon-button circle"
          type="button"
          aria-label={t.a11y.next}
          onClick={() => step(1)}
        >
          <ArrowRight size={18} aria-hidden />
        </button>
      </div>
    </div>
  );
}

// Echo the fine connections in the cover without altering any logo artwork.
function Network() {
  const nodes = [
    [105, 381],
    [226, 333],
    [345, 356],
    [420, 245],
    [555, 290],
    [650, 195],
    [595, 94],
    [743, 58],
    [757, 282],
    [530, 437],
    [286, 467],
  ];
  return (
    <svg className="connections" viewBox="0 0 800 480" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".9">
        <path d="M0 444 105 381 226 333 345 356 420 245 555 290 650 195 595 94 743 58 834 -10M105 381l43 112 78-160L420 245 595 94 555 290 743 58 650 195 757 282 845 149M595 94 805 260M650 195 860 136M743 58l14 224-202 8-25 147-185-81-59 111-60-134M757 282l94 148M555 290 345 356 105 381 286 467l244-30-110-192M530 437l227-155" />
        <path
          opacity=".45"
          d="m142 232 84 101 90-188 104 100L530 55l65 39L706-8l37 66 96 43M345 356l-29-211M530 437l120-242 45 280M650 195 530 55"
        />
      </g>
      {nodes.map(([x, y], i) => (
        <g key={x}>
          <circle fill="currentColor" cx={x} cy={y} r={i % 2 ? 4.2 : 2.8} />
          {i % 2 === 1 && (
            <circle stroke="currentColor" strokeWidth=".9" opacity=".6" cx={x} cy={y} r="9" />
          )}
        </g>
      ))}
    </svg>
  );
}
