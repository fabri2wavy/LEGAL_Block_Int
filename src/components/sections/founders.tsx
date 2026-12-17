import Image from "next/image";
import { UserRound, ArrowUpRight } from "lucide-react";
import type { Founder } from "@/types/institution";
import { institution } from "@/config/institution";
import { messages as t } from "@/messages";

function Profile({ person }: { person: Founder }) {
  const role = t.founders[person.role];
  const details = ["expertise", "experience", "education"] as const;
  return (
    <article className="profile">
      {person.portrait ? (
        <div className="portrait">
          <Image
            src={person.portrait}
            alt={`${t.a11y.portrait} ${person.name || role}`}
            fill
            sizes="(max-width: 640px) 80vw, 230px"
            className="grayscale object-cover object-top"
          />
        </div>
      ) : (
        <div className="portrait-pending">
          <UserRound size={38} aria-hidden />
          {t.founders.picturePending}
        </div>
      )}
      <div>
        <h3>{person.name || role}</h3>
        {person.name && <p className="role">{role}</p>}
        <p className="copy">{person.biography || t.founders.pending}</p>
        {details.some((key) => person[key]) && (
          <dl>
            {details.map(
              (key) =>
                person[key] && (
                  <div key={key}>
                    <dt>{t.founders[key]}</dt>
                    <dd>{person[key]}</dd>
                  </div>
                ),
            )}
          </dl>
        )}
        {person.linkedin && (
          <a
            className="text-link"
            href={person.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t.founders.profile} ${person.name || role}`}
          >
            {t.founders.linkedin}
            <ArrowUpRight aria-hidden size={17} />
          </a>
        )}
      </div>
    </article>
  );
}
export function Founders() {
  return (
    <div className="origins">
      <div className="wrap section-pad" id="fundadores">
        <section aria-labelledby="founders-title">
          <div className="founders-intro">
            <div>
              <p className="eyebrow">{t.founders.label}</p>
              <h2 className="section-title" id="founders-title">
                {t.founders.title}
              </h2>
              <p className="subtitle">{t.founders.subtitle}</p>
            </div>
            <p className="copy">
              {institution.name} {t.founders.intro}
            </p>
          </div>
          <div className="profiles grid lg:grid-cols-2">
            {institution.founders.map((person) => (
              <Profile key={person.role} person={person} />
            ))}
          </div>
        </section>
        <section id="historia" className="history" aria-labelledby="history-title">
          <h2 id="history-title">{t.founders.historyTitle}</h2>
          <p className="copy">{t.founders.history}</p>
        </section>
      </div>
    </div>
  );
}
