import { contactCard } from "../../lib/formats";
import { profile } from "../../lib/profile";

export const dynamic = "force-static";

export function GET() {
  return new Response(contactCard(profile), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="andrew-fulton.vcf"',
    },
  });
}
