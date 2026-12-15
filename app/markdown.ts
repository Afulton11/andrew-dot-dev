import { profile } from "../lib/profile";

export function asMarkdown(body: string, path: string) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${new URL(path, profile.site)}>; rel="canonical"`,
    },
  });
}
