import { handleInquiry } from "@/lib/server/handle-inquiry";

export const runtime = "nodejs";
export function POST(request: Request) {
  return handleInquiry(request, "membership");
}
