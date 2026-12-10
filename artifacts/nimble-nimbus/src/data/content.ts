export type PublicationType = "Nibble" | "Field Note" | "Deep Dive";

export interface Article {
  id: string;
  type: PublicationType;
  readTime: string;
  title: string;
  intro: string;
  body: string;
  link?: string;
  linkText?: string;
}

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Labs", href: "/labs" },
  { label: "Ventures", href: "/ventures" },
  { label: "Nexus", href: "/nexus" },
  { label: "Insights", href: "/insights" },
] as const;

export type NavItem = (typeof navItems)[number];

export interface PathStep {
  title: string;
  description: string;
}

export const pathSteps: readonly PathStep[] = [
  {
    title: "Discover",
    description: "Name the real question before anyone starts decorating the answer.",
  },
  {
    title: "Prototype",
    description: "Make the smallest convincing thing, then put it in the hands of people who matter.",
  },
  {
    title: "Accelerate",
    description: "Turn battle-tested prototypes into a working MVP and validate with real users.",
  },
  {
    title: "Connect",
    description: "Bring in the right talent and skills to gain momentum.",
  },
] as const;

export interface Principle {
  title: string;
  copy: string;
}

export const principles: readonly Principle[] = [
  {
    title: "Build",
    copy: "Turn a hypothesis into the smallest working MVP so you can test real demand before committing months of build.",
  },
  {
    title: "Measure",
    copy: "Track how people actually use and pay for the product, focusing on actionable behaviour over vanity numbers.",
  },
  {
    title: "Learn",
    copy: "Use what the evidence shows to decide fast: persevere on what works, or pivot before waste compounds.",
  },
] as const;

export const articles: readonly Article[] = [
  {
    id: "field-note-sidestep-01",
    type: "Field Note",
    readTime: "12 min",
    title: "Field notes from the messy middle",
    intro:
      "Five things we heard at the first Sidestep salon in Islington exploring transitions, creative itches, and what comes next.",
    body: "From Night 01 at The Island Queen in Islington: people are entering the messy middle with eyes wide open, AI is muddying what feels real and trusted, and making, building, nature, and play are emerging as antidotes to living in a simulation. Read the full dispatch for overheard lines, themes, and outtakes from the night.",
    link: "https://sidestep.nimblenimbus.co.uk/fieldnotes",
    linkText: "Read full field notes",
  },
  {
    id: "nibble-altitude",
    type: "Nibble",
    readTime: "01 min",
    title: "The altitude test: knowing when to zoom out",
    intro:
      "A practical note on finding the useful distance from a problem before the solution starts making noise.",
    body: "The first version of a product is rarely a product. It is a point of view with enough shape to be argued with. The altitude test is simple: can you describe the change you want to create without describing the interface? If not, go higher. The sharper question usually arrives just after the obvious answer.",
  },
  {
    id: "nibble-prototype",
    type: "Nibble",
    readTime: "01 min",
    title: "A prototype is a conversation, not a miniature launch",
    intro:
      "What to build when certainty is expensive and the useful signal is still hiding.",
    body: "A prototype earns its keep by making a conversation more specific. It should expose the risk, not disguise it. We look for one behavior, one audience, and one honest moment of friction. Everything else can wait until the question has earned more detail.",
    link: "https://nimblenimbus.substack.com/",
    linkText: "Read full post on Substack",
  },
  {
    id: "nibble-collaborator",
    type: "Nibble",
    readTime: "01 min",
    title: "The quiet power of the right collaborator",
    intro:
      "A field guide to knowing which missing perspective can move an idea forward.",
    body: "Partnership is not a roster exercise. The best collaborator changes the quality of the question in the room. We bring people in for a distinct point of view, a specific craft, or a lived relationship to the problem — never just to make the team look complete.",
  },
  {
    id: "deep-dive-feature-factory",
    type: "Deep Dive",
    readTime: "07 min",
    title: "Escaping the Feature Factory",
    intro:
      "How to move software organisations from shipping endless outputs to managing by real outcomes.",
    body: 'Shipping software is an activity, not an achievement. Success only starts when customer behaviour changes. To escape the feature factory, teams must separate outputs (what you build) from outcomes (measurable behavioural change). Frame goals as a two-way negotiation, single-task squads on one primary outcome for 2–3 quarters, distinguish discovery learning from performance targets, and redefine "Done" to evaluate real-world impact.',
    link: "https://nimblenimbus.substack.com/p/nibble-01-escaping-the-feature-factory",
    linkText: "Read full post on Substack",
  },
  {
    id: "deep-dive-code-bottleneck",
    type: "Deep Dive",
    readTime: "07 min",
    title: "Writing code is no longer the bottleneck",
    intro:
      "Why the next tech wave belongs to seasoned builders with deep domain expertise and operational discernment.",
    body: "For decades, tech romanticised the twenty-something founder hacking in a hoodie. But with the mechanical production layer commoditised by modern agentic workflows, writing code is no longer the bottleneck. When execution labour drops to near zero, the scarce assets commanding maximum leverage are taste, domain knowledge, and operational discernment. Seasoned operators who know where legacy systems fail can now deploy autonomous agent fleets to build, test, and ship working solutions in days rather than months.",
    link: "https://nimblenimbus.substack.com/p/nibbles-02-writing-code-is-no-longer",
    linkText: "Read full post on Substack",
  },
] as const;
