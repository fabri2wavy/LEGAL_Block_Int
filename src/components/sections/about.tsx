import Image from "next/image";
import {
  BookOpenText,
  Globe2,
  Handshake,
  Landmark,
  Scale,
  ShieldCheck,
  ScrollText,
} from "lucide-react";
import { images, institution } from "@/config/institution";
import { messages as t } from "@/messages";

const principles = [Globe2, Landmark, BookOpenText];
const values = [ScrollText, Handshake, Scale, ShieldCheck];

export function About() {
  return (
    <section className="wrap section-pad about" id="nosotros" aria-labelledby="about-title">
      <div className="about-photo">
        <Image src={images.flags} alt={t.a11y.flags} fill sizes="(max-width: 850px) 92vw, 43vw" />
      </div>
      <div>
        <p className="eyebrow">{t.about.label}</p>
        <h2 className="section-title" id="about-title">
          {t.about.title}
        </h2>
        <p className="copy">
          <strong>{institution.name}</strong> {t.about.description}
        </p>
        <p className="copy">{t.about.purpose}</p>
        <ul className="principles">
          {t.about.principles.map((title, i) => {
            const Icon = principles[i];
            return (
              <li key={title}>
                <Icon size={23} aria-hidden />
                {title}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Mission() {
  return (
    <section className="mission dark" id="mision" aria-labelledby="mission-title">
      <Image src={images.network} alt="" fill sizes="100vw" className="object-cover" />
      <div className="wrap relative">
        <h2 id="mission-title" className="eyebrow centered">
          {t.mission.title}
        </h2>
        <p>
          {t.mission.lead} <em>{t.mission.emphasis}</em> {t.mission.rest}
        </p>
      </div>
    </section>
  );
}

export function Values() {
  return (
    <section className="wrap section-pad values" id="valores" aria-labelledby="values-title">
      <h2 className="section-title" id="values-title">
        {t.values.title}
      </h2>
      <ul className="value-list grid sm:grid-cols-2 lg:grid-cols-4">
        {t.values.items.map(({ title, text }, i) => {
          const Icon = values[i];
          return (
            <li key={title}>
              <Icon aria-hidden size={34} />
              <h3>{title}</h3>
              <p className="copy">{text}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
