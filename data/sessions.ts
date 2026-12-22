export const sessions = {
  Wedding: {
    action: "Check my date",
    prompt: "Where are you getting married? Tell me about the people and traditions you want me to photograph.",
    answer: "If the venue or timeline is still up in the air, send me the city and a rough date. I’ll ask about coverage and travel before putting together a quote.",
  },
  Proposal: {
    action: "Plan a surprise",
    prompt: "Where are you thinking of proposing? Let me know if there’s a safe time or way to get in touch.",
    answer: "Tell me what your partner knows so far. We can plan where I’ll stand, how I’ll recognize you and what happens after the surprise.",
  },
  Graduation: {
    action: "Ask about a session",
    prompt: "Tell me about your campus spots, outfits and anyone joining you.",
    answer: "I’ll help pick a route around campus and guide you through each portrait. Your private gallery arrives in 5–10 business days, depending on your package.",
  },
  Portrait: {
    action: "Plan a portrait session",
    prompt: "How do you want to use these portraits? Share any ideas about light, clothing or locations.",
    answer: "You don’t need posing experience. I’ll help you choose a location and give you direction during the session.",
  },
  "Music Video": {
    action: "Discuss a music video",
    prompt: "Tell me about your track, the mood and when you want to release it. A link to a demo is welcome.",
    answer: "A song or even a rough idea is enough to start. We’ll talk about the concept, locations, shoot schedule and budget before I quote the project.",
  },
  Other: {
    action: "Get in touch",
    prompt: "What do you have in mind?",
    answer: "Send me what you know so far. I’ll get back to you about availability, pricing and the next steps.",
  },
};

export type Session = keyof typeof sessions;

export const workLinks = [
  { label: "Weddings", type: "Wedding", href: "/weddings" },
  { label: "Proposals", type: "Proposal", href: "/proposals" },
  { label: "Graduations", type: "Graduation", href: "/graduations" },
  { label: "Films", type: "Music Video", href: "/films" },
] as const;

export function asSession(value?: string): Session | undefined {
  return value && Object.hasOwn(sessions, value) ? value as Session : undefined;
}

export function inquiryHref(type?: Session) {
  return type ? `/contact?type=${encodeURIComponent(type)}` : "/contact";
}
