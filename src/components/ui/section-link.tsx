import type { ComponentProps } from "react";
import type { SectionId } from "@/config/site";

// Keep in-page links native so back/forward, repeated clicks and scroll padding agree.
type Props = Omit<ComponentProps<"a">, "href" | "id"> & { section: SectionId };
export function SectionLink({ section, children, ...props }: Props) {
  return (
    <a href={`/#${section}`} {...props}>
      {children}
    </a>
  );
}
