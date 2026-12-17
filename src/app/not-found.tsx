import Link from "next/link";
import { messages as t } from "@/messages";
export default function NotFound() {
  return (
    <div className="wrap legal-page section-pad">
      <p className="eyebrow">404</p>
      <h1 className="section-title">{t.notFound.title}</h1>
      <p className="copy">{t.notFound.text}</p>
      <Link className="text-link" href="/">
        {t.legal.back}
      </Link>
    </div>
  );
}
