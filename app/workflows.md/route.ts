import { workflowMarkdown } from "../../lib/formats";
import { profile } from "../../lib/profile";
import { workflows } from "../../lib/workflows";
import { asMarkdown } from "../markdown";

export const dynamic = "force-static";

export function GET() {
  return asMarkdown(workflowMarkdown(profile), workflows.path);
}
