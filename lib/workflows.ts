import { fullName, profile } from "./profile.ts";

export const workflows = {
  path: "/workflows",
  markdownPath: "/workflows.md",
  label: "How I look for bottlenecks",
  title: `AI for ${profile.metro} businesses | ${fullName(profile)}`,
  heading: "Where could AI help your business?",
  description: `A practical way to find workflow bottlenecks, from slow quotes to repeated data entry. Walk through a job with ${fullName(profile)} in the ${profile.metro} area.`,
  introduction: `I’m ${fullName(profile)}, an applied AI engineer in ${profile.city}. Through ${profile.business}, I help owners in ${profile.metro} and the surrounding suburbs find bottlenecks in their business and decide where AI or automation could help.`,
  firstStep:
    "Pick a recent job that took longer than it should have. Trace it from the first customer request to the final invoice. At each step, write down how long someone worked and how long the job waited.",
  example: "How can a 20-minute quote take two days?",
  scenarios: [
    {
      cause: "It sat in an inbox.",
      action:
        "Who knew it was their turn to review it? Try naming a reviewer when the request comes in. See how long the next quote waits.",
    },
    {
      cause: "Someone had to enter the order twice.",
      action:
        "If the same fields move from one system to another, check whether the two can share them directly.",
    },
    {
      cause: "The details were scattered across emails.",
      action:
        "This is where I’d test AI. Have it pull the quantities, dates and changes into a draft and flag what’s missing. Let the estimator check each detail against the original messages.",
    },
  ],
  next: "How would you know it helped?",
  trial:
    "I’d try it on a few old requests with private details removed. Compare the drafts with the quotes you actually sent. What did the AI miss? Once you’ve checked its work, would your customer have heard back sooner?",
  invitation:
    "Tell me where work gets stuck and how often it happens. A sentence or two is enough. Please leave out customer details. If other owners keep hitting the same snag, I’d like to build a tool you could all use.",
};
