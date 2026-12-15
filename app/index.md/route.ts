import { markdown } from "../../lib/formats";
import { profile } from "../../lib/profile";
import { asMarkdown } from "../markdown";

export const dynamic = "force-static";

export function GET() {
  return asMarkdown(markdown(profile), "/");
}
