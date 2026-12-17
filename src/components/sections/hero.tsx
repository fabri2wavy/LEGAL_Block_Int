import { ArrowDown, ArrowRight } from "lucide-react";
import { messages as t } from "@/messages";
import { HeroGallery } from "./hero-gallery";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="hero">
      <HeroGallery />
      <div className="wrap hero-inner">
        <p className="eyebrow">{t.hero.label}</p>
        <h1 id="hero-title">
          {t.hero.title[0]}
          <br /> {t.hero.title[1]}
          <br /> <em>{t.hero.title[2]}</em>
        </h1>
        <p className="hero-description">{t.meta.description}</p>
        <div className="hero-actions">
          <a href="#membresia" className="button button-gold">
            {t.hero.join}
            <ArrowRight size={19} aria-hidden />
          </a>
          <a href="#mision" className="mission-link">
            {t.hero.mission}
            <ArrowDown size={18} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
