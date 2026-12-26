// Cosine similarity over TF-IDF vectors. Build the vocabulary from the examples only.
const words = (input: string) => input.toLowerCase().match(/[a-z0-9]+/g) ?? [];

export function createMatcher<T extends { examples: string }>(items: readonly T[]) {
  const frequency = new Map<string, number>();
  for (const item of items) {
    for (const word of new Set(words(item.examples))) frequency.set(word, (frequency.get(word) ?? 0) + 1);
  }

  function vector(tokens: string[]) {
    const weights = new Map<string, number>();
    for (const word of new Set(tokens)) {
      const count = frequency.get(word);
      if (count) weights.set(word, 1 + Math.log(items.length / count));
    }
    const length = Math.hypot(...weights.values()) || 1;
    for (const [word, weight] of weights) weights.set(word, weight / length);
    return weights;
  }

  const index = items.map(item => ({ item, weights: vector(words(item.examples)) }));
  return (input: string) => {
    const query = vector(words(input));
    const matches = index.map(({ item, weights }) => {
      const terms = [...query.keys()].filter(word => weights.has(word));
      const score = terms.reduce((sum, word) => sum + query.get(word)! * weights.get(word)!, 0);
      return { item, score, terms };
    }).sort((a,b) => b.score - a.score);
    return matches[0]?.score >= .18 ? matches[0] : null;
  };
}

const answers = [
  {
    examples: "who introduction background experience skills engineer expertise career role different name profile",
    title: "About Wong Zhao Xuan", href: "/about",
    text: "Wong Zhao Xuan is a full-stack software engineer. His work connects user journeys with interfaces, API contracts and the data behind them.",
  },
  {
    examples: "built build work projects project portfolio website zhaox created contribution case study",
    title: "ZhaoX case study", href: "/projects/zhaox",
    text: "ZhaoX is a working portfolio. Its case study explains why there are two paths from Home, how the site is built and what a usability test could reveal.",
  },
  {
    examples: "product products strategy process approach requirements lifecycle roadmap discovery needs",
    title: "Product lifecycle", href: "/#focus-title",
    text: "Zhao Xuan starts with a user task, defines success and maps the experience to service boundaries. The homepage walks through six stages using this site as the example.",
  },
  {
    examples: "frontend react typescript technology stack next technologies motion design animation accessibility canvas",
    title: "How motion works", href: "/writing/motion-controls",
    text: "ZhaoX uses Next.js, React, TypeScript and Canvas. One shared preference coordinates CSS transitions, particle drawing and pointer effects across pages.",
  },
  {
    examples: "backend architecture system systems database caching cache api performance scale scalability",
    title: "System sketch", href: "/lab/system-sketch",
    text: "System sketch walks through how a browser, an API, a cache and a database handle a request. Compare the two paths to see when the database read can be skipped.",
  },
  {
    examples: "contact hire connect email linkedin github resume reach hiring",
    title: "Contact", href: "/contact",
    text: "You can reach Zhao Xuan by email or LinkedIn. The Contact page also links to his GitHub profile, @zwong83.",
  },
  {
    examples: "ai artificial intelligence agent assistant machine learning retrieval matching search",
    title: "Inside Ask ZhaoX", href: "/lab/agent",
    text: "Ask ZhaoX compares your words to a small index of portfolio topics. It selects a written answer and its source locally. The agent experiment shows the matched terms and score.",
  },
  {
    examples: "experiments demos lab experiment interactive demo try playground",
    title: "Visit the Lab", href: "/lab",
    text: "The Lab includes a cache simulator, API playground, particle wave and other interactive examples. The data and controls run in your browser.",
  },
];

export const answerQuestion = createMatcher(answers);

export const classifyIdea = createMatcher([
  { examples: "booking bookings schedule appointments appointment reservation reservations calendar classes tutor salon meeting",
    pattern: "Scheduling", flow: "Choose a slot → confirm → reschedule", risk: "What if two people request the same slot?", measure: "Bookings completed without a follow-up message" },
  { examples: "shop store ecommerce marketplace order orders shopping delivery checkout buy sell",
    pattern: "Commerce", flow: "Find an item → review the order → confirm", risk: "What if an item sells out during checkout?", measure: "Completed orders per checkout started" },
  { examples: "tracker track tasks project projects habits habit expense expenses budget finance dashboard goals progress",
    pattern: "Tracking", flow: "Add an entry → see progress → adjust a goal", risk: "How does someone correct an accidental entry?", measure: "People recording another entry within seven days" },
  { examples: "assistant chat bot chatbot ai support knowledge search answers find help learning",
    pattern: "Assisted search", flow: "Ask → inspect a source → mark the result useful", risk: "How does the product respond when evidence is missing?", measure: "Questions resolved with a verified source" },
]);
