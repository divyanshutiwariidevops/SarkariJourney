const basic = { track: "basic", phase: "basic", priority: "must", priorityLabel: "Foundation" };
const banking = { track: "banking", phase: "banking", priority: "critical", priorityLabel: "Very high priority" };
const mains = { track: "mains", phase: "mains", priority: "very-high", priorityLabel: "Mains" };
const ssc = { track: "ssc", phase: "ssc", priority: "senior", priorityLabel: "SSC extra" };

export const SYLLABUS = {
  outcomes: [
    "Cover analogy, series, blood relations, and directions before puzzle sets.",
    "Spend the most time on syllogism, inequality, seating, and puzzles.",
    "Add input-output, Venn diagrams, and reasoning data sufficiency for Prelims and Mains.",
    "Prepare statement-based and critical reasoning for Banking Mains.",
    "Keep calendar, clock, and decision making as shorter Mains blocks.",
    "Add non-verbal and figure counting after the banking puzzle base is steady."
  ],
  tracks: [
    { id: "all", label: "All modules" },
    { id: "basic", label: "Basic reasoning" },
    { id: "banking", label: "Banking reasoning" },
    { id: "mains", label: "Mains reasoning" },
    { id: "ssc", label: "SSC reasoning" }
  ],
  phases: [
    { id: "basic", label: "Part 1 · Basic reasoning" },
    { id: "banking", label: "Part 2 · Banking reasoning" },
    { id: "mains", label: "Part 3 · Mains reasoning" },
    { id: "ssc", label: "Part 4 · SSC reasoning" }
  ],
  modules: [
    {
      id: "m1", num: "01", short: "Analogy", ...basic,
      title: "Analogy",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "1.A", title: "Analogy", items: [
          "Number analogy",
          "Alphabet analogy",
          "Word analogy",
          "Meaning-based analogy",
          "Relationship analogy",
          "Mathematical analogy",
          "Letter-position analogy",
          "Figure analogy",
          "Classification analogy",
          "Logical analogy",
          "Advanced analogy questions"
        ]}
      ]
    },
    {
      id: "m2", num: "02", short: "Odd One Out", ...basic,
      title: "Classification / Odd One Out",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "2.A", title: "Classification", items: [
          "Number classification",
          "Alphabet classification",
          "Word classification",
          "Pair classification",
          "Letter-number classification",
          "Mathematical classification",
          "Figure classification",
          "Meaning-based classification",
          "Logical classification",
          "Relationship-based classification"
        ]}
      ]
    },
    {
      id: "m3", num: "03", short: "Coding", ...basic,
      title: "Coding and Decoding",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "3.A", title: "Basic coding", items: [
          "Letter coding",
          "Number coding",
          "Alphabet-position coding",
          "Reverse alphabet coding",
          "Word coding",
          "Substitution coding"
        ]},
        { code: "3.B", title: "Intermediate coding", items: [
          "Letter shifting",
          "Number shifting",
          "Mixed coding",
          "Position-based coding",
          "Symbol-based coding",
          "Conditional coding"
        ]},
        { code: "3.C", title: "Advanced coding", items: [
          "Chinese coding",
          "Matrix coding",
          "Sentence coding",
          "New-pattern coding",
          "Decoding based on multiple conditions"
        ]}
      ]
    },
    {
      id: "m4", num: "04", short: "Series", ...basic,
      title: "Series",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "4.A", title: "Series", items: [
          "Number series",
          "Alphabet series",
          "Alphanumeric series",
          "Missing number series",
          "Wrong number series",
          "Mixed series",
          "Continuous pattern series",
          "Letter-position series",
          "Dictionary order",
          "Word-based series",
          "Symbol series",
          "Double and alternate series",
          "Mathematical pattern series"
        ]}
      ]
    },
    {
      id: "m5", num: "05", short: "Blood Relations", ...basic,
      title: "Blood Relations",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "5.A", title: "Blood relations", items: [
          "Basic family relationships",
          "Father and mother relations",
          "Brother and sister relations",
          "Grandparents and grandchildren",
          "Uncle and aunt relations",
          "Cousin relationships",
          "Generation-based questions",
          "Family tree",
          "Coded blood relations",
          "Pointing-based questions",
          "Puzzle-based blood relations",
          "Multiple-person relationships"
        ]}
      ]
    },
    {
      id: "m6", num: "06", short: "Direction", ...basic,
      title: "Direction and Distance",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "6.A", title: "Direction and distance", items: [
          "Four basic directions",
          "Eight directions",
          "North, South, East and West",
          "Diagonal directions",
          "Left and right turns",
          "Clockwise movement",
          "Anticlockwise movement",
          "Shortest distance",
          "Distance calculation",
          "Final direction",
          "Shadow-based questions",
          "Coded direction problems",
          "Multiple-turn problems",
          "Direction-based puzzles"
        ]}
      ]
    },
    {
      id: "m7", num: "07", short: "Ranking", ...basic,
      title: "Ranking and Order",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "7.A", title: "Ranking and order", items: [
          "Position from left",
          "Position from right",
          "Total number of persons",
          "Rank comparison",
          "Height-based ranking",
          "Age-based ranking",
          "Weight-based ranking",
          "Multiple ranking",
          "Interchange of positions",
          "Position after removal",
          "Position after addition",
          "Order-based puzzles"
        ]}
      ]
    },
    {
      id: "m8", num: "08", short: "Alphabet", ...basic,
      title: "Alphabet and Dictionary Test",
      note: "Part 1 · Basic reasoning",
      sections: [
        { code: "8.A", title: "Alphabet and dictionary", items: [
          "Alphabet positions",
          "Reverse alphabet positions",
          "Letter pairs",
          "Vowel and consonant identification",
          "Word formation",
          "Meaningful word formation",
          "Dictionary arrangement",
          "Alphabetical order",
          "Letter series",
          "Position of letters",
          "Word-based coding",
          "Counting letters in words"
        ]}
      ]
    },
    {
      id: "m9", num: "09", short: "Syllogism", ...banking,
      title: "Syllogism",
      note: "Part 2 · Very high priority for banking",
      sections: [
        { code: "9.A", title: "Basic concepts", items: [
          "Statements",
          "Conclusions",
          "All",
          "Some",
          "No",
          "Some not",
          "Universal statements",
          "Particular statements"
        ]},
        { code: "9.B", title: "Intermediate concepts", items: [
          "Venn diagram method",
          "Possibility cases",
          "Either-or cases",
          "Negative conclusions",
          "Multiple statements",
          "Reverse syllogism"
        ]},
        { code: "9.C", title: "Advanced concepts", items: [
          "Coded syllogism",
          "Only and only a few",
          "Only a few statements",
          "At least and at most",
          "Possibility-based conclusions",
          "Multiple-conclusion questions",
          "New-pattern syllogism"
        ]}
      ]
    },
    {
      id: "m10", num: "10", short: "Inequality", ...banking,
      title: "Inequality",
      note: "Part 2 · Very high priority for banking",
      sections: [
        { code: "10.A", title: "Inequality", items: [
          "Basic inequalities",
          "Greater than",
          "Less than",
          "Greater than or equal to",
          "Less than or equal to",
          "Equal to",
          "Not equal to",
          "Direct inequality",
          "Coded inequality",
          "Symbol-based inequality",
          "Combined inequalities",
          "Either-or cases",
          "Conclusion-based inequality",
          "Mathematical inequalities",
          "New-pattern inequality"
        ]}
      ]
    },
    {
      id: "m11", num: "11", short: "Seating", ...banking,
      title: "Seating Arrangement",
      note: "Part 2 · Very high priority for banking",
      sections: [
        { code: "11.A", title: "Linear arrangement", items: [
          "Single-row seating",
          "Double-row seating",
          "Multiple-row seating",
          "Persons facing north",
          "Persons facing south",
          "Persons facing opposite directions",
          "Unknown number of persons",
          "Variable-based seating"
        ]},
        { code: "11.B", title: "Circular arrangement", items: [
          "Circular seating facing inside",
          "Circular seating facing outside",
          "Mixed inward and outward seating",
          "Multiple people around a circle",
          "Variable-based circular arrangement"
        ]},
        { code: "11.C", title: "Square and rectangular arrangement", items: [
          "Square table arrangement",
          "Rectangular table arrangement",
          "Persons facing centre",
          "Persons facing outside",
          "Mixed-direction arrangement"
        ]},
        { code: "11.D", title: "Advanced seating", items: [
          "Parallel seating",
          "Floor-based seating",
          "Uncertain number of persons",
          "Seating with professions",
          "Seating with cities",
          "Seating with colours",
          "Seating with multiple conditions"
        ]}
      ]
    },
    {
      id: "m12", num: "12", short: "Puzzles", ...banking,
      title: "Puzzles",
      note: "Part 2 · Very high priority for banking",
      sections: [
        { code: "12.1", title: "Floor-based puzzles", items: [
          "Single building",
          "Multiple floors",
          "Different people on different floors",
          "Floors with additional variables",
          "Floor and flat-based puzzles"
        ]},
        { code: "12.2", title: "Box-based puzzles", items: [
          "Stacking boxes",
          "Vertical box arrangement",
          "Horizontal box arrangement",
          "Colour-based boxes",
          "Weight-based boxes",
          "Box position and numbering"
        ]},
        { code: "12.3", title: "Month-based puzzles", items: [
          "Month arrangement",
          "Date arrangement",
          "Different months and years",
          "Multiple events",
          "Month and profession combinations"
        ]},
        { code: "12.4", title: "Day-based puzzles", items: [
          "Weekly scheduling",
          "Monday to Sunday arrangement",
          "Multiple events on different days",
          "Time-based scheduling",
          "Day and subject combinations"
        ]},
        { code: "12.5", title: "Comparison-based puzzles", items: [
          "Age comparison",
          "Height comparison",
          "Weight comparison",
          "Salary comparison",
          "Marks comparison",
          "Ranking-based comparison"
        ]},
        { code: "12.6", title: "Distribution puzzles", items: [
          "Person and city",
          "Person and profession",
          "Person and colour",
          "Person and subject",
          "Person and department",
          "Multiple-variable distribution"
        ]},
        { code: "12.7", title: "Advanced puzzles", items: [
          "Scheduling puzzles",
          "Selection puzzles",
          "Group formation",
          "Team-based puzzles",
          "Designation-based puzzles",
          "Uncertain-variable puzzles",
          "Hybrid puzzles",
          "Multiple-condition puzzles",
          "Circular puzzle arrangements"
        ]}
      ]
    },
    {
      id: "m13", num: "13", short: "Input-Output", ...banking,
      title: "Input and Output",
      note: "Part 2 · Banking reasoning",
      sections: [
        { code: "13.A", title: "Input and output", items: [
          "Basic input-output",
          "Word arrangement",
          "Number arrangement",
          "Alphabet arrangement",
          "Mixed word-number arrangement",
          "Symbol arrangement",
          "Machine-based input-output",
          "Step-wise arrangement",
          "Pattern identification",
          "Conditional input-output",
          "New-pattern input-output",
          "Reverse input-output"
        ]}
      ]
    },
    {
      id: "m14", num: "14", short: "Venn", ...banking,
      title: "Venn Diagram",
      note: "Part 2 · Banking reasoning",
      sections: [
        { code: "14.A", title: "Venn diagram", items: [
          "Two-set Venn diagrams",
          "Three-set Venn diagrams",
          "Four-set Venn diagrams",
          "Relationship diagrams",
          "Classification diagrams",
          "Logical Venn diagrams",
          "Syllogism-based Venn diagrams",
          "Overlapping groups",
          "Common and uncommon elements",
          "Advanced set relationships"
        ]}
      ]
    },
    {
      id: "m15", num: "15", short: "Data Sufficiency", ...banking,
      title: "Data Sufficiency",
      note: "Part 2 · Banking reasoning",
      sections: [
        { code: "15.A", title: "Data sufficiency", items: [
          "Basic data sufficiency",
          "One-statement questions",
          "Two-statement questions",
          "Three-statement questions",
          "Number-based questions",
          "Blood relation questions",
          "Direction questions",
          "Ranking questions",
          "Seating arrangement questions",
          "Puzzle-based questions",
          "Age-based questions",
          "Coded relationship questions"
        ]}
      ]
    },
    {
      id: "m16", num: "16", short: "Logical", ...mains,
      title: "Logical Reasoning",
      note: "Part 3 · Advanced banking reasoning for Mains",
      sections: [
        { code: "16.A", title: "Logical reasoning", items: [
          "Statement and conclusion",
          "Statement and assumption",
          "Statement and argument",
          "Statement and course of action",
          "Cause and effect",
          "Assertion and reason",
          "Inference-based questions",
          "Strengthening an argument",
          "Weakening an argument",
          "Decision making",
          "Critical reasoning",
          "Logical consistency",
          "Paradox-based questions"
        ]}
      ]
    },
    {
      id: "m17", num: "17", short: "Statements", ...mains,
      title: "Statement-Based Reasoning",
      note: "Part 3 · Mains",
      sections: [
        { code: "17.A", title: "Statement-based reasoning", items: [
          "Statement and conclusion",
          "Statement and assumption",
          "Statement and inference",
          "Statement and argument",
          "Statement and course of action",
          "Statement and evidence",
          "Statement and implication",
          "Statement and recommendation",
          "Multiple-statement analysis"
        ]}
      ]
    },
    {
      id: "m18", num: "18", short: "Critical", ...mains,
      title: "Critical Reasoning",
      note: "Part 3 · Mains",
      sections: [
        { code: "18.A", title: "Critical reasoning", items: [
          "Strengthen the argument",
          "Weaken the argument",
          "Find the assumption",
          "Identify the conclusion",
          "Identify the premise",
          "Find the logical gap",
          "Evaluate an argument",
          "Draw valid inferences",
          "Resolve a paradox",
          "Cause and effect",
          "Necessary and sufficient conditions",
          "Logical reasoning passages"
        ]}
      ]
    },
    {
      id: "m19", num: "19", short: "Operations", ...mains,
      title: "Mathematical Operations",
      note: "Part 3 · Mains",
      sections: [
        { code: "19.A", title: "Mathematical operations", items: [
          "Symbol substitution",
          "Sign interchange",
          "Equation balancing",
          "Operator replacement",
          "Mathematical expression",
          "Missing operator",
          "Number-based operations",
          "BODMAS-based reasoning",
          "Conditional mathematical operations"
        ]}
      ]
    },
    {
      id: "m20", num: "20", short: "Decisions", ...mains,
      title: "Decision Making",
      note: "Part 3 · Mains",
      sections: [
        { code: "20.A", title: "Decision making", items: [
          "Situation-based decisions",
          "Eligibility-based decisions",
          "Condition-based selection",
          "Rule-based decisions",
          "Case-based analysis",
          "Multiple-condition decisions",
          "Administrative decisions",
          "Priority-based decisions"
        ]}
      ]
    },
    {
      id: "m21", num: "21", short: "Calendar", ...mains,
      title: "Calendar and Clock",
      note: "Part 3 · Mains",
      sections: [
        { code: "21.A", title: "Calendar", items: [
          "Days of the week",
          "Odd days",
          "Leap years",
          "Ordinary years",
          "Date calculation",
          "Day and date problems",
          "Repeated calendars"
        ]},
        { code: "21.B", title: "Clock", items: [
          "Hour hand",
          "Minute hand",
          "Second hand",
          "Angle between hands",
          "Coinciding hands",
          "Opposite hands",
          "Gain and loss of time",
          "Mirror-image clock",
          "Time-based questions"
        ]}
      ]
    },
    {
      id: "m22", num: "22", short: "Non-Verbal", ...ssc,
      title: "Non-Verbal Reasoning",
      note: "Part 4 · SSC CGL and CHSL",
      sections: [
        { code: "22.A", title: "Figure-based questions", items: [
          "Figure series",
          "Figure analogy",
          "Figure classification",
          "Pattern completion",
          "Embedded figures",
          "Missing figure",
          "Figure matching",
          "Figure counting"
        ]},
        { code: "22.B", title: "Image and folding questions", items: [
          "Mirror images",
          "Water images",
          "Paper folding",
          "Paper cutting",
          "Hole punching",
          "Figure rotation",
          "Shape transformation"
        ]},
        { code: "22.C", title: "Spatial reasoning", items: [
          "Cube and dice",
          "Open and closed dice",
          "Counting cubes",
          "Counting surfaces",
          "Rotation of objects",
          "Spatial visualization",
          "Spatial orientation"
        ]}
      ]
    },
    {
      id: "m23", num: "23", short: "Figures", ...ssc,
      title: "Visual and Analytical Reasoning",
      note: "Part 4 · SSC",
      sections: [
        { code: "23.A", title: "Visual and analytical reasoning", items: [
          "Counting triangles",
          "Counting squares",
          "Counting rectangles",
          "Counting circles",
          "Counting lines",
          "Counting angles",
          "Hidden figures",
          "Embedded figures",
          "Matrix-based figures",
          "Figure completion",
          "Pattern recognition",
          "Analytical figure problems"
        ]}
      ]
    },
    {
      id: "m24", num: "24", short: "Miscellaneous", ...ssc,
      title: "Miscellaneous Reasoning",
      note: "Part 4 · SSC",
      sections: [
        { code: "24.A", title: "Miscellaneous reasoning", items: [
          "Similarities and differences",
          "Alphabetical arrangement",
          "Number arrangement",
          "Word formation",
          "Jumbling",
          "Coding-based classification",
          "Maps and routes",
          "Relationship concepts",
          "Graph interpretation",
          "Analytical reasoning",
          "Logical sequencing"
        ]}
      ]
    },
    {
      id: "m25", num: "25", short: "Mixed", ...ssc,
      title: "Advanced Mixed Reasoning",
      note: "Part 4 · SSC plus banking Mains new pattern",
      sections: [
        { code: "25.A", title: "Advanced mixed reasoning", items: [
          "Mixed seating puzzles",
          "Multiple-variable puzzles",
          "Coded blood relations",
          "Coded directions",
          "Advanced syllogism",
          "Complex inequality",
          "Input-output combinations",
          "Data sufficiency combinations",
          "Multi-statement logical reasoning",
          "Banking Mains new-pattern questions"
        ]}
      ]
    }
  ]
};
