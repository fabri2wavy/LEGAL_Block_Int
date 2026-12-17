import Image from "next/image";
import { ArrowUpRight, Check, Landmark } from "lucide-react";
import { mailAvailable } from "@/lib/server/mail";
import { Email } from "@/components/layout/footer";
import { MembershipDialog } from "@/components/forms/membership-dialog";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { institution, images } from "@/config/institution";
import { messages as t } from "@/messages";

export function Membership() {
  return (
    <section className="membership dark" id="membresia" aria-labelledby="membership-title">
      <div className="map">
        <Image
          src={images.map}
          alt=""
          fill
          sizes="(max-width: 850px) 100vw,65vw"
          className="object-contain"
        />
      </div>
      <div className="wrap section-pad relative">
        <p className="eyebrow">{t.membership.label}</p>
        <h2 id="membership-title" className="section-title">
          {t.membership.title}
        </h2>
        <p className="copy">{t.membership.text}</p>
        <ul className="grid gap-3">
          {t.membership.benefits.map((text) => (
            <li key={text} className="flex items-start gap-3">
              <Check size={19} aria-hidden className="shrink-0" />
              {text}
            </li>
          ))}
        </ul>
        <MembershipDialog available={mailAvailable("membership")} />
      </div>
    </section>
  );
}

export function Governance() {
  return (
    <section className="wrap governance" id="gobernanza" aria-labelledby="governance-title">
      <div className="flex gap-5 items-center">
        <Landmark size={42} aria-hidden className="shrink-0" />
        <h2 id="governance-title">{t.governance.title}</h2>
      </div>
      <div>
        <p className="copy">{t.governance.text}</p>
        {institution.bylaws && (
          <a
            className="text-link"
            href={institution.bylaws}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.governance.statutes}
            <ArrowUpRight aria-hidden size={17} />
          </a>
        )}
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contacto" className="wrap section-pad contact" aria-labelledby="contact-title">
      <div>
        <p className="eyebrow">{t.contact.label}</p>
        <h2 className="section-title" id="contact-title">
          {t.contact.title}
        </h2>
        <p className="copy">{t.contact.text}</p>
        <Email />
      </div>
      <InquiryForm kind="contact" available={mailAvailable("contact")} />
    </section>
  );
}
