import { SYLLABUS as mathsSyllabus } from "./data/maths";
import { SYLLABUS as englishSyllabus } from "./data/english";
import { SYLLABUS as reasoningSyllabus } from "./data/reasoning";
import { SYLLABUS as awarenessSyllabus } from "./data/awareness";

export const mathsPage = {
  id: "maths",
  path: "/",
  theme: "theme-maths",
  storageKey: "sarkari-maths-progress-v1",
  brand: "Maths · Banking + SSC",
  documentTitle: "Banking & SSC Mathematics Syllabus",
  kicker: "Complete detailed syllabus",
  title: "Banking & SSC Mathematics",
  lede: "Calculation and banking arithmetic come first. Data Interpretation is the highest-priority block for Prelims and Mains. SSC geometry, mensuration, and trigonometry come after that base is under control.",
  objective: "Build speed from the number system through partnership, then treat tables, graphs, caselets, and arithmetic DI as daily work. Add SSC topics only after banking arithmetic and DI are steady.",
  startId: "m1",
  startLabel: "Start with Number System",
  focusId: "m15",
  focusLabel: "Open Data Interpretation",
  searchPlaceholder: "Search topics, formulas, question types…",
  footer: "Mathematics checks stay on this device, separate from English, Reasoning, and GK.",
  syllabus: mathsSyllabus
};

export const englishPage = {
  id: "english",
  path: "/english",
  theme: "theme-english",
  storageKey: "sarkari-english-progress-v1",
  brand: "English · Banking + SSC",
  documentTitle: "Banking & SSC English Syllabus",
  kicker: "Complete detailed syllabus",
  title: "Banking & SSC English",
  lede: "Grammar is the foundation. Banking exams put the highest weight on reading comprehension, cloze tests, error detection, para jumbles, and new-pattern questions. SSC asks for deeper grammar, idioms, and one-word substitutions.",
  objective: "Learn parts of speech through conditionals, then move vocabulary into exam use. Prioritise RC, cloze, fillers, and rearrangement for banking, and keep the Banking versus SSC priority table in view while you revise.",
  startId: "m1",
  startLabel: "Start with Parts of Speech",
  focusId: "m17",
  focusLabel: "Open Reading Comprehension",
  searchPlaceholder: "Search grammar, vocabulary, question types…",
  footer: "English checks stay on this device, separate from Mathematics, Reasoning, and GK.",
  syllabus: englishSyllabus
};

export const reasoningPage = {
  id: "reasoning",
  path: "/reasoning",
  theme: "theme-reasoning",
  storageKey: "sarkari-reasoning-progress-v1",
  brand: "Reasoning · Banking + SSC",
  documentTitle: "Banking & SSC Reasoning Syllabus",
  kicker: "Complete detailed syllabus",
  title: "Banking & SSC Reasoning",
  lede: "Analogy through alphabet tests build the base. Banking Prelims and Mains depend on syllogism, inequality, seating arrangement, and puzzles. SSC adds non-verbal and figure reasoning.",
  objective: "Finish basic reasoning, then spend most of the time on puzzles, seating, syllogism, and inequality. Mains logical reasoning and SSC figure questions sit on top of that core.",
  startId: "m1",
  startLabel: "Start with Analogy",
  focusId: "m9",
  focusLabel: "Open Syllogism",
  searchPlaceholder: "Search puzzles, patterns, question types…",
  footer: "Reasoning checks stay on this device, separate from Mathematics, English, and GK.",
  syllabus: reasoningSyllabus
};

export const awarenessPage = {
  id: "gk",
  path: "/gk",
  theme: "theme-gk",
  storageKey: "sarkari-gk-progress-v1",
  brand: "GK · Banking + SSC 2027",
  documentTitle: "General Awareness, GK & Current Affairs Syllabus 2027",
  kicker: "Complete detailed syllabus · 2027",
  title: "General Awareness, GK & Current Affairs",
  lede: "Current affairs is the highest-priority block for Banking Mains. Banking awareness matters for IBPS, SBI, and RBI. Static GK is the high-priority block for SSC, with Madhya Pradesh, computers, and international organisations beside it.",
  objective: "Revise national, banking, and economy current affairs first. Learn each scheme, report, institution, and organisation with its year, body, and role. Add history, polity, geography, and science for SSC, and MP GK when the vacancy is in the state.",
  startId: "m1",
  startLabel: "Start with National Current Affairs",
  focusId: "m14",
  focusLabel: "Open Banking Awareness",
  searchPlaceholder: "Search schemes, reports, institutions…",
  footer: "GK checks stay on this device, separate from Mathematics, English, and Reasoning.",
  syllabus: awarenessSyllabus
};
