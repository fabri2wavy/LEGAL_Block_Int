import Link from "next/link";
import { SectionLink } from "@/components/ui/section-link";
import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { institution } from "@/config/institution";
import { legalPaths, navigation } from "@/config/site";
import { messages as t } from "@/messages";
import { Brand } from "./brand";

export function Email() {
  return (
    <div className="email flex items-start gap-3">
      <Mail aria-hidden size={19} className="mt-0.5 shrink-0" />
      {institution.email ? (
        <a href={`mailto:${institution.email}`}>{institution.email}</a>
      ) : (
        <span>{t.contact.emailPending}</span>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Brand />
            <p>{t.meta.organization}</p>
          </div>
          <nav aria-label={t.a11y.secondary} className="footer-nav">
            {navigation.map((id) => (
              <SectionLink key={id} section={id}>
                {t.nav[id]}
              </SectionLink>
            ))}
          </nav>
          <div className="grid content-start gap-4">
            <Email />
            {institution.networks.map((link) => (
              <a
                className="inline-flex items-center gap-1"
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowUpRight aria-hidden size={16} />
              </a>
            ))}
          </div>
          <SectionLink
            section="inicio"
            className="icon-button circle"
            aria-label={t.a11y.backToTop}
          >
            <ArrowUp size={20} aria-hidden />
          </SectionLink>
        </div>
        <div className="footer-info">
          <p>
            © 2026 {institution.name}. {t.footer.rights}
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label={t.a11y.legal}>
            {legalPaths.map((path) => (
              <Link key={path} href={`/${path}`}>
                {t.legal[path]}
              </Link>
            ))}
          </nav>
        </div>
        <p className="disclaimer">{t.footer.disclaimer}</p>
      </div>
    </footer>
  );
}
