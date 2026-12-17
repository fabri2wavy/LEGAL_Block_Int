import { LegalDocument, legalMetadata } from "@/components/ui/legal-document";

export const metadata = legalMetadata("aviso-legal");
export default function Page() {
  return <LegalDocument slug="aviso-legal" />;
}
