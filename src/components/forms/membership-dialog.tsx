"use client";
import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { messages as t } from "@/messages";
import { InquiryForm } from "./inquiry-form";

export function MembershipDialog({ available }: { available: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="button button-gold"
        type="button"
        aria-haspopup="dialog"
        aria-controls="application"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          ref.current?.showModal();
        }}
      >
        {t.membership.action}
        <ArrowRight size={18} aria-hidden />
      </button>
      <dialog
        id="application"
        className="application"
        ref={ref}
        aria-labelledby="application-title"
        onClick={(event) => {
          if (event.target === ref.current) ref.current?.close();
        }}
      >
        <div>
          <div className="application-head">
            <h2 id="application-title">{t.membership.formTitle}</h2>
            <button
              className="icon-button"
              type="button"
              aria-label={t.a11y.close}
              onClick={() => ref.current?.close()}
            >
              <X size={24} aria-hidden />
            </button>
          </div>
          <InquiryForm kind="membership" available={available} />
        </div>
      </dialog>
    </>
  );
}
