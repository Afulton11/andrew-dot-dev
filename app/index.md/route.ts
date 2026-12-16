import { markdown } from "../../lib/formats";
import { profile } from "../../lib/profile";

export const dynamic = "force-static";

export function GET() {
  return new Response(markdown(profile), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${profile.site}>; rel="canonical"`,
    },
  });
}
