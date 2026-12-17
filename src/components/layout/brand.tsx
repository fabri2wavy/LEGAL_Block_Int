import { SectionLink } from "@/components/ui/section-link";
import Image from "next/image";
import { institution } from "@/config/institution";
import { messages as t } from "@/messages";

export function Brand() {
  return (
    <SectionLink
      section="inicio"
      className="brand"
      aria-label={`${institution.name} · ${t.a11y.home}`}
    >
      <Image
        src={institution.logo}
        alt={institution.name}
        width={684}
        height={190}
        unoptimized
        loading="eager"
      />
    </SectionLink>
  );
}
