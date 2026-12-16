import { llmsIndex } from "../../lib/formats";
import { profile } from "../../lib/profile";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsIndex(profile), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
