import Image from "next/image";
import {
  ArrowUpRight,
  Blocks,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Mic2,
  Network,
  Users,
} from "lucide-react";
import { images } from "@/config/institution";
import { activityLinks } from "@/content/resources";
import type { Activity } from "@/types/institution";
import { messages as t } from "@/messages";

const specialties = [Blocks, Network, FileCheck2];
const activityIcons = {
  research: BookOpen,
  conferences: Mic2,
  groups: Users,
  education: GraduationCap,
};

export function Expertise() {
  return (
    <section className="practice" id="especializacion" aria-labelledby="practice-title">
      <div className="wrap section-pad">
        <p className="eyebrow">{t.expertise.label}</p>
        <h2 className="section-title" id="practice-title">
          {t.expertise.title}
        </h2>
        <div className="areas grid md:grid-cols-3">
          {t.expertise.items.map(({ title, text }, i) => {
            const Icon = specialties[i];
            return (
              <article key={title}>
                <div className="flex justify-between items-center">
                  <Icon size={36} aria-hidden />
                  <span aria-hidden>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p className="copy">{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Activities() {
  return (
    <section
      id="actividades"
      className="wrap section-pad activities"
      aria-labelledby="activities-title"
    >
      <div>
        <p className="eyebrow">{t.activities.label}</p>
        <h2 className="section-title" id="activities-title">
          {t.activities.title}
        </h2>
        <ul>
          {(Object.keys(activityIcons) as Activity[]).map((key) => {
            const Icon = activityIcons[key];
            const item = t.activities.items[key];
            return (
              <li key={key}>
                <Icon size={25} aria-hidden />
                <div>
                  <h3>{item.title}</h3>
                  <p className="copy">{item.text}</p>
                  {activityLinks[key].map((link) => (
                    <a key={link.href} className="text-link" href={link.href}>
                      {link.title}
                      <ArrowUpRight aria-hidden size={16} />
                    </a>
                  ))}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="activity-photo">
        <Image
          fill
          src={images.library}
          alt={t.a11y.library}
          sizes="(max-width:850px) 92vw,42vw"
          className="object-cover"
        />
      </div>
    </section>
  );
}
