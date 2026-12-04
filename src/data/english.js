const grammar = { track: "grammar", phase: "grammar", priority: "must", priorityLabel: "Foundation" };
const vocab = { track: "vocab", phase: "vocab", priority: "high", priorityLabel: "Vocabulary" };
const banking = { track: "banking", phase: "banking", priority: "critical", priorityLabel: "Banking priority" };
const ssc = { track: "ssc", phase: "ssc", priority: "senior", priorityLabel: "SSC extra" };

export const SYLLABUS = {
  outcomes: [
    "Build grammar from parts of speech through conditional sentences.",
    "Turn synonyms, idioms, and one-word substitutions into usable vocabulary.",
    "Give reading comprehension, cloze tests, and error detection the most banking time.",
    "Practise para jumbles, word swap, connectors, and phrase replacement for new-pattern sets.",
    "Use the Banking versus SSC table to decide what to revise twice.",
    "Add SSC narration, question tags, and spelling work after banking English is steady."
  ],
  tracks: [
    { id: "all", label: "All modules" },
    { id: "grammar", label: "Grammar" },
    { id: "vocab", label: "Vocabulary" },
    { id: "banking", label: "Banking English" },
    { id: "ssc", label: "SSC English" }
  ],
  phases: [
    { id: "grammar", label: "Part 1 · Grammar" },
    { id: "vocab", label: "Part 2 · Vocabulary" },
    { id: "banking", label: "Part 3 · Banking English" },
    { id: "ssc", label: "Part 4 · SSC English" }
  ],
  comparison: {
    title: "Banking vs SSC English priority",
    note: "Revise Very High cells first",
    columns: ["Topic", "Banking", "SSC"],
    rows: [
      ["Grammar", "High", "Very High"],
      ["Tenses", "High", "Very High"],
      ["Subject-Verb Agreement", "High", "Very High"],
      ["Articles", "High", "Very High"],
      ["Prepositions", "High", "Very High"],
      ["Vocabulary", "Very High", "Very High"],
      ["Synonyms & Antonyms", "High", "Very High"],
      ["One-word Substitution", "Medium", "Very High"],
      ["Idioms & Phrases", "High", "Very High"],
      ["Reading Comprehension", "Very High", "High"],
      ["Cloze Test", "Very High", "Very High"],
      ["Para Jumbles", "Very High", "High"],
      ["Error Detection", "Very High", "Very High"],
      ["Phrase Replacement", "Very High", "Low"],
      ["Word Swap", "Very High", "Low"],
      ["Sentence Connectors", "High", "Low"],
      ["Critical Reasoning", "High", "Low"],
      ["Sentence Improvement", "High", "Very High"]
    ]
  },
  modules: [
    {
      id: "m1", num: "01", short: "Parts of Speech", ...grammar,
      title: "Parts of Speech",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "1.1", title: "Noun", items: [
          "Definition and identification",
          "Common noun",
          "Proper noun",
          "Collective noun",
          "Abstract noun",
          "Material noun",
          "Countable and uncountable nouns",
          "Singular and plural nouns",
          "Gender",
          "Possessive case",
          "Number rules",
          "Noun-related errors"
        ]},
        { code: "1.2", title: "Pronoun", items: [
          "Personal pronouns",
          "Possessive pronouns",
          "Reflexive pronouns",
          "Emphatic pronouns",
          "Demonstrative pronouns",
          "Relative pronouns",
          "Interrogative pronouns",
          "Indefinite pronouns",
          "Distributive pronouns",
          "Reciprocal pronouns",
          "Pronoun agreement",
          "Pronoun reference errors"
        ]},
        { code: "1.3", title: "Verb", items: [
          "Main verbs",
          "Helping verbs",
          "Transitive verbs",
          "Intransitive verbs",
          "Finite verbs",
          "Non-finite verbs",
          "Regular verbs",
          "Irregular verbs",
          "Linking verbs",
          "Stative verbs",
          "Verb forms (V1, V2, V3)",
          "Subject and verb agreement"
        ]},
        { code: "1.4", title: "Adjective", items: [
          "Adjective of quality",
          "Adjective of quantity",
          "Adjective of number",
          "Demonstrative adjective",
          "Possessive adjective",
          "Interrogative adjective",
          "Proper adjective",
          "Degrees of comparison",
          "Positive degree",
          "Comparative degree",
          "Superlative degree",
          "Adjective order"
        ]},
        { code: "1.5", title: "Adverb", items: [
          "Adverb of manner",
          "Adverb of time",
          "Adverb of place",
          "Adverb of frequency",
          "Adverb of degree",
          "Adverb of reason",
          "Adverb of affirmation",
          "Adverb of negation",
          "Position of adverbs",
          "Adjective vs adverb"
        ]},
        { code: "1.6", title: "Other parts of speech", items: [
          "Prepositions",
          "Conjunctions",
          "Interjections",
          "Articles",
          "Determiners"
        ]}
      ]
    },
    {
      id: "m2", num: "02", short: "Tenses", ...grammar,
      title: "Tenses",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "2.A", title: "Present tense", items: [
          "Simple Present",
          "Present Continuous",
          "Present Perfect",
          "Present Perfect Continuous"
        ]},
        { code: "2.B", title: "Past tense", items: [
          "Simple Past",
          "Past Continuous",
          "Past Perfect",
          "Past Perfect Continuous"
        ]},
        { code: "2.C", title: "Future tense", items: [
          "Simple Future",
          "Future Continuous",
          "Future Perfect",
          "Future Perfect Continuous"
        ]},
        { code: "2.D", title: "Advanced tense topics", items: [
          "Identification of tenses",
          "Tense conversion",
          "Tense consistency",
          "Sequence of tenses",
          "Tense-based error detection",
          "Use of since and for",
          "Use of already, yet and just",
          "Conditional tense structures",
          "Mixed tense questions"
        ]}
      ]
    },
    {
      id: "m3", num: "03", short: "Agreement", ...grammar,
      title: "Subject-Verb Agreement",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "3.A", title: "Subject-verb agreement", items: [
          "Singular and plural subjects",
          "Singular subject with singular verb",
          "Plural subject with plural verb",
          "Subject separated from verb",
          "Either and Neither",
          "Either…or",
          "Neither…nor",
          "Each and Every",
          "Everyone and Everybody",
          "Someone and Somebody",
          "Collective nouns",
          "Uncountable nouns",
          "A number of vs The number of",
          "One of the",
          "Along with and Together with",
          "As well as",
          "Not only…but also",
          "Many a",
          "More than one",
          "Subject-verb agreement with quantities",
          "Common agreement errors"
        ]}
      ]
    },
    {
      id: "m4", num: "04", short: "Articles", ...grammar,
      title: "Articles",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "4.A", title: "Articles", items: [
          "Introduction to articles",
          "Definite article – The",
          "Indefinite article – A and An",
          "Zero article",
          "Use of A",
          "Use of An",
          "Use of The",
          "Articles with singular nouns",
          "Articles with plural nouns",
          "Articles with proper nouns",
          "Articles with geographical names",
          "Articles with institutions",
          "Articles with abbreviations",
          "Articles with adjectives",
          "Common article errors"
        ]}
      ]
    },
    {
      id: "m5", num: "05", short: "Prepositions", ...grammar,
      title: "Prepositions",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "5.A", title: "Basic prepositions", items: [
          "In, On, At",
          "By, With",
          "From, To",
          "For, Since",
          "Between, Among",
          "Beside, Besides",
          "Above, Over",
          "Below, Under",
          "Across, Through",
          "Into, Onto",
          "During, While",
          "Until, Till",
          "Before, After",
          "Against, Towards"
        ]},
        { code: "5.B", title: "Advanced prepositions", items: [
          "Dependent prepositions",
          "Prepositional phrases",
          "Prepositions of time",
          "Prepositions of place",
          "Prepositions of movement",
          "Prepositions with adjectives",
          "Prepositions with verbs",
          "Prepositions with nouns",
          "Common preposition errors",
          "Fixed preposition combinations"
        ]}
      ]
    },
    {
      id: "m6", num: "06", short: "Conjunctions", ...grammar,
      title: "Conjunctions",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "6.A", title: "Conjunctions", items: [
          "Coordinating conjunctions",
          "Subordinating conjunctions",
          "Correlative conjunctions",
          "Compound conjunctions",
          "And, But, Or",
          "Because, Although, Though",
          "Either…or",
          "Neither…nor",
          "Not only…but also",
          "Both…and",
          "Whether…or",
          "No sooner…than",
          "Hardly…when",
          "Scarcely…when",
          "Lest",
          "Unless",
          "Until",
          "Sentence connection rules"
        ]}
      ]
    },
    {
      id: "m7", num: "07", short: "Modals", ...grammar,
      title: "Modals and Auxiliary Verbs",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "7.A", title: "Modals and auxiliary verbs", items: [
          "Can and Could",
          "May and Might",
          "Shall and Should",
          "Will and Would",
          "Must",
          "Ought to",
          "Need",
          "Dare",
          "Used to",
          "Have to",
          "Has to",
          "Had to",
          "Be able to",
          "Modal perfect structures",
          "Modal-based sentence correction"
        ]}
      ]
    },
    {
      id: "m8", num: "08", short: "Voice", ...grammar,
      title: "Active and Passive Voice",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "8.A", title: "Active and passive voice", items: [
          "Subject, object and verb",
          "Active voice structure",
          "Passive voice structure",
          "Conversion of tenses",
          "Passive with modal verbs",
          "Passive with two objects",
          "Passive with infinitives",
          "Passive with gerunds",
          "Passive with reporting verbs",
          "Imperative sentences",
          "Interrogative sentences",
          "Special passive constructions"
        ]}
      ]
    },
    {
      id: "m9", num: "09", short: "Speech", ...grammar,
      title: "Direct and Indirect Speech",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "9.A", title: "Direct and indirect speech", items: [
          "Direct speech basics",
          "Indirect speech basics",
          "Reporting verbs",
          "Reporting statements",
          "Reporting questions",
          "Reporting commands",
          "Reporting requests",
          "Reporting exclamations",
          "Pronoun changes",
          "Tense changes",
          "Time and place changes",
          "Universal truths",
          "Modal changes",
          "Advanced narration conversion"
        ]}
      ]
    },
    {
      id: "m10", num: "10", short: "Non-Finite", ...grammar,
      title: "Non-Finite Verbs",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "10.A", title: "Non-finite verbs", items: [
          "Infinitives",
          "Bare infinitives",
          "To-infinitives",
          "Gerunds",
          "Present participles",
          "Past participles",
          "Perfect participles",
          "Gerund vs infinitive",
          "Participial phrases",
          "Misplaced participles",
          "Dangling modifiers"
        ]}
      ]
    },
    {
      id: "m11", num: "11", short: "Clauses", ...grammar,
      title: "Clauses and Sentence Structure",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "11.A", title: "Clauses and sentence structure", items: [
          "Subject and predicate",
          "Phrase vs clause",
          "Independent clause",
          "Dependent clause",
          "Noun clause",
          "Adjective clause",
          "Adverb clause",
          "Main clause",
          "Subordinate clause",
          "Simple sentence",
          "Compound sentence",
          "Complex sentence",
          "Compound-complex sentence",
          "Conditional sentences",
          "Relative clauses",
          "Parallel construction",
          "Sentence transformation"
        ]}
      ]
    },
    {
      id: "m12", num: "12", short: "Conditionals", ...grammar,
      title: "Conditional Sentences",
      note: "Part 1 · English grammar foundation",
      sections: [
        { code: "12.A", title: "Conditional sentences", items: [
          "Zero conditional",
          "First conditional",
          "Second conditional",
          "Third conditional",
          "Mixed conditional",
          "If and Unless",
          "Provided that",
          "In case",
          "As long as",
          "Had I known",
          "Were I to",
          "Conditional inversion"
        ]}
      ]
    },
    {
      id: "m13", num: "13", short: "Vocabulary", ...vocab,
      title: "Vocabulary",
      note: "Part 2 · Vocabulary development",
      sections: [
        { code: "13.A", title: "Word meanings", items: [
          "Synonyms",
          "Antonyms",
          "One-word substitutions",
          "Homonyms",
          "Homophones",
          "Homographs",
          "Confusing words",
          "Commonly misused words",
          "Contextual vocabulary",
          "Word usage"
        ]},
        { code: "13.B", title: "Word formation", items: [
          "Root words",
          "Prefixes",
          "Suffixes",
          "Compound words",
          "Word families",
          "Noun formation",
          "Verb formation",
          "Adjective formation",
          "Adverb formation"
        ]},
        { code: "13.C", title: "Advanced vocabulary", items: [
          "Collocations",
          "Phrasal verbs",
          "Idiomatic expressions",
          "Foreign words used in English",
          "Common Latin phrases",
          "Formal vocabulary",
          "Business vocabulary",
          "Financial vocabulary",
          "Editorial vocabulary"
        ]}
      ]
    },
    {
      id: "m14", num: "14", short: "Idioms", ...vocab,
      title: "Idioms and Phrases",
      note: "Part 2 · Vocabulary development",
      sections: [
        { code: "14.A", title: "Idioms and phrases", items: [
          "Daily-use idioms",
          "Business idioms",
          "Financial idioms",
          "Phrasal expressions",
          "Proverbs",
          "Common expressions",
          "Idioms with get",
          "Idioms with take",
          "Idioms with make",
          "Idioms with break",
          "Idioms with put",
          "Idioms with look",
          "Idioms with bring",
          "Idioms with turn",
          "Idioms with keep",
          "Idiom-based sentence usage"
        ]}
      ]
    },
    {
      id: "m15", num: "15", short: "One Word", ...vocab,
      title: "One-Word Substitution",
      note: "Part 2 · Vocabulary development",
      sections: [
        { code: "15.A", title: "One-word substitution", items: [
          "People and professions",
          "Government and administration",
          "Science and technology",
          "Literature and language",
          "Nature and environment",
          "Psychology and behaviour",
          "Medical terminology",
          "Social relationships",
          "Legal terminology",
          "Common examination vocabulary"
        ]}
      ]
    },
    {
      id: "m16", num: "16", short: "Spelling", ...vocab,
      title: "Spelling and Word Correction",
      note: "Part 2 · Vocabulary development",
      sections: [
        { code: "16.A", title: "Spelling and word correction", items: [
          "Common spelling mistakes",
          "British and American spelling",
          "Silent letters",
          "Double consonants",
          "Homophones",
          "Confusing spellings",
          "Incorrect word usage",
          "Word replacement",
          "Correct word selection",
          "Sentence-level spelling correction"
        ]}
      ]
    },
    {
      id: "m17", num: "17", short: "RC", ...banking,
      title: "Reading Comprehension",
      note: "Part 3 · Highest priority for banking Prelims and Mains",
      intro: "Banking English lives in passages. Move from direct facts to tone, then to assumption and editorial sets.",
      sections: [
        { code: "17.A", title: "Basic level", items: [
          "Understanding passages",
          "Identifying main ideas",
          "Finding supporting details",
          "Direct factual questions",
          "Title selection",
          "Vocabulary in context"
        ]},
        { code: "17.B", title: "Intermediate level", items: [
          "Inference-based questions",
          "Author's tone",
          "Author's intention",
          "Conclusion-based questions",
          "Logical interpretation",
          "Statement-based questions",
          "True and false statements"
        ]},
        { code: "17.C", title: "Advanced level", items: [
          "Critical reasoning passages",
          "Assumption-based questions",
          "Strengthening and weakening arguments",
          "Central theme",
          "Paragraph summary",
          "Multiple passage comprehension",
          "Banking and finance passages",
          "Economy and business passages",
          "Editorial-based passages",
          "Social and environmental passages"
        ]}
      ]
    },
    {
      id: "m18", num: "18", short: "Cloze", ...banking,
      title: "Cloze Test",
      note: "Part 3 · Banking English",
      sections: [
        { code: "18.A", title: "Cloze test", items: [
          "Basic cloze test",
          "Grammar-based cloze",
          "Vocabulary-based cloze",
          "Context-based cloze",
          "Connector-based cloze",
          "Preposition-based cloze",
          "Tense-based cloze",
          "Double blank cloze",
          "Multiple blank cloze",
          "Advanced paragraph cloze"
        ]}
      ]
    },
    {
      id: "m19", num: "19", short: "Fillers", ...banking,
      title: "Fill in the Blanks",
      note: "Part 3 · Banking English",
      sections: [
        { code: "19.A", title: "Fill in the blanks", items: [
          "Single fillers",
          "Double fillers",
          "Triple fillers",
          "Grammar-based fillers",
          "Vocabulary-based fillers",
          "Contextual fillers",
          "Preposition-based fillers",
          "Connector-based fillers",
          "Phrase-based fillers",
          "Sentence completion"
        ]}
      ]
    },
    {
      id: "m20", num: "20", short: "Errors", ...banking,
      title: "Error Detection",
      note: "Part 3 · Banking English",
      sections: [
        { code: "20.A", title: "Error detection", items: [
          "Subject-verb agreement errors",
          "Tense errors",
          "Article errors",
          "Preposition errors",
          "Pronoun errors",
          "Adjective errors",
          "Adverb errors",
          "Conjunction errors",
          "Verb form errors",
          "Parallelism errors",
          "Modifier errors",
          "Redundancy errors",
          "Sentence structure errors",
          "Conditional sentence errors",
          "Advanced grammar-based errors"
        ]}
      ]
    },
    {
      id: "m21", num: "21", short: "Correction", ...banking,
      title: "Sentence Improvement and Correction",
      note: "Part 3 · Banking English",
      sections: [
        { code: "21.A", title: "Sentence improvement and correction", items: [
          "Sentence improvement",
          "Sentence correction",
          "Phrase replacement",
          "Grammar correction",
          "Tense correction",
          "Subject-verb correction",
          "Preposition correction",
          "Vocabulary correction",
          "Redundancy removal",
          "Incorrect phrase identification",
          "Contextual sentence improvement"
        ]}
      ]
    },
    {
      id: "m22", num: "22", short: "Para Jumbles", ...banking,
      title: "Para Jumbles and Sentence Rearrangement",
      note: "Part 3 · Banking English",
      sections: [
        { code: "22.A", title: "Para jumbles and rearrangement", items: [
          "Basic sentence rearrangement",
          "Paragraph rearrangement",
          "Opening sentence identification",
          "Closing sentence identification",
          "Connector identification",
          "Pronoun-based linking",
          "Chronological order",
          "Logical flow",
          "Paragraph coherence",
          "New-pattern para jumbles",
          "Odd sentence out",
          "Sentence insertion",
          "Paragraph completion"
        ]}
      ]
    },
    {
      id: "m23", num: "23", short: "New Pattern", ...banking,
      title: "Advanced Banking English",
      note: "Part 3 · Banking Prelims and Mains",
      sections: [
        { code: "23.A", title: "Advanced banking English", items: [
          "Word swap",
          "Word replacement",
          "Sentence connectors",
          "Match the columns",
          "Phrase connectors",
          "Sentence starters",
          "Paragraph completion",
          "Para summary",
          "Double error detection",
          "Multiple error detection",
          "New-pattern cloze tests",
          "Advanced vocabulary in context",
          "Critical reasoning through passages"
        ]}
      ]
    },
    {
      id: "m24", num: "24", short: "SSC English", ...ssc,
      title: "SSC-Specific English",
      note: "Part 4 · Additional preparation for SSC CGL and CHSL",
      sections: [
        { code: "24.A", title: "Grammar", items: [
          "Advanced subject-verb agreement",
          "Advanced tenses",
          "Advanced articles",
          "Advanced prepositions",
          "Active and passive voice",
          "Direct and indirect speech",
          "Sentence transformation",
          "Narration",
          "Conditional sentences",
          "Degrees of comparison",
          "Question tags"
        ]},
        { code: "24.B", title: "SSC question types", items: [
          "Spotting errors",
          "Sentence improvement",
          "Sentence rearrangement",
          "Para jumbles",
          "One-word substitution",
          "Idioms and phrases",
          "Synonyms and antonyms",
          "Cloze test",
          "Reading comprehension",
          "Spelling correction",
          "Fill in the blanks",
          "Active and passive conversion",
          "Direct and indirect conversion"
        ]},
        { code: "24.C", title: "Additional practice", items: [
          "Vocabulary revision",
          "Previous-year SSC questions",
          "Grammar rule-based exercises",
          "Mixed English mock tests"
        ]}
      ]
    }
  ]
};
