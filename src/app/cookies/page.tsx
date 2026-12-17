import { LegalDocument, legalMetadata } from "@/components/ui/legal-document";

export const metadata = legalMetadata("cookies");
export default function Page() {
  return <LegalDocument slug="cookies" />;
}
