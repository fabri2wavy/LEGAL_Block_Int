import { LegalDocument, legalMetadata } from "@/components/ui/legal-document";

export const metadata = legalMetadata("privacidad");
export default function Page() {
  return <LegalDocument slug="privacidad" />;
}
