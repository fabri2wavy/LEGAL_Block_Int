"use client";

import { SectionLink } from "@/components/ui/section-link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { navigation, type SectionId } from "@/config/site";
import { messages as t } from "@/messages";

function useActiveSection() {
  const path = usePathname();
  const [active, setActive] = useState<SectionId>("inicio");
  useEffect(() => {
    if (path !== "/") return;
    const sections = navigation.map((id) => ({ id, element: document.getElementById(id) }));
    let frame = 0;
    function update() {
      frame = 0;
      const boundary = Math.max(110, window.innerHeight * 0.28);
      const current = sections
        .filter(({ element }) => element && element.getBoundingClientRect().top <= boundary)
        .at(-1);
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atEnd ? "contacto" : (current?.id ?? "inicio"));
    }
    function queueUpdate() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    queueUpdate();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", queueUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", queueUpdate);
    };
  }, [path]);
  return path === "/" ? active : null;
}

export function Header({ brand }: { brand: ReactNode }) {
  const active = useActiveSection();
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1180px)");
    const close = () => {
      if (desktop.matches) panel.current?.close();
    };
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const close = () => panel.current?.close();
  const links = navigation.map((id) => (
    <SectionLink
      key={id}
      section={id}
      onClick={close}
      aria-current={active === id ? "location" : undefined}
    >
      {t.nav[id]}
    </SectionLink>
  ));
  const join = (
    <SectionLink className="button button-outline" section="membresia" onClick={close}>
      {t.hero.join}
      <ArrowUpRight size={17} aria-hidden />
    </SectionLink>
  );
  return (
    <header className="site-header">
      <div className="header-inner">
        {brand}
        <nav aria-label={t.a11y.navigation} className="desktop-nav">
          {links}
        </nav>
        <div className="flex items-center gap-5">
          {join}
          <button
            type="button"
            className="menu-trigger icon-button"
            aria-label={t.a11y.menu}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true });
              panel.current?.showModal();
              setOpen(true);
            }}
          >
            <Menu aria-hidden size={27} />
          </button>
        </div>
      </div>
      <dialog
        ref={panel}
        id="mobile-menu"
        className="mobile-menu"
        aria-label={t.a11y.navigation}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === panel.current) close();
        }}
      >
        <div>
          <div className="header-inner">
            <button
              className="icon-button ml-auto"
              type="button"
              onClick={close}
              aria-label={t.a11y.closeMenu}
            >
              <X aria-hidden size={27} />
            </button>
          </div>
          <nav aria-label={t.a11y.navigation}>
            {links}
            {join}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
