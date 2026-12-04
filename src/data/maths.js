const core = { track: "core", phase: "calc", priority: "must", priorityLabel: "Banking core" };
const arithmetic = { track: "core", phase: "arithmetic", priority: "high", priorityLabel: "Banking arithmetic" };
const di = { track: "di", phase: "di", priority: "critical", priorityLabel: "Highest priority" };
const mains = { track: "di", phase: "di", priority: "very-high", priorityLabel: "Mains" };
const ssc = { track: "ssc", phase: "ssc", priority: "senior", priorityLabel: "SSC extra" };

export const SYLLABUS = {
  outcomes: [
    "Finish calculation and basic mathematics before timed mocks.",
    "Cover profit and loss through ages as complete banking arithmetic.",
    "Treat Data Interpretation as the highest-priority block for Prelims and Mains.",
    "Practise caselets, missing DI, and arithmetic-based sets until they feel routine.",
    "Add quantity comparison, quadratic equations, and probability for Mains.",
    "Start SSC geometry, mensuration, and trigonometry only after banking DI is steady."
  ],
  tracks: [
    { id: "all", label: "All modules" },
    { id: "core", label: "Calculation & arithmetic" },
    { id: "di", label: "Data interpretation" },
    { id: "ssc", label: "SSC mathematics" }
  ],
  phases: [
    { id: "calc", label: "Part 1 · Calculation" },
    { id: "arithmetic", label: "Part 2 · Arithmetic" },
    { id: "di", label: "Part 3 · Data interpretation" },
    { id: "ssc", label: "Part 4 · SSC mathematics" }
  ],
  modules: [
    {
      id: "m1", num: "01", short: "Number System", ...core,
      title: "Number System",
      note: "Part 1 · Calculation and basic mathematics",
      intro: "Number fundamentals, divisibility, HCF and LCM, and the digit tricks that show up in simplification and DI.",
      sections: [
        { code: "1.A", title: "Number fundamentals", items: [
          "Natural numbers",
          "Whole numbers",
          "Integers",
          "Rational numbers",
          "Irrational numbers",
          "Real numbers",
          "Positive and negative numbers",
          "Even and odd numbers",
          "Prime and composite numbers",
          "Co-prime numbers",
          "Consecutive numbers",
          "Face value and place value"
        ]},
        { code: "1.B", title: "Divisibility", items: [
          "Divisibility rules (2–13)",
          "Prime factorization",
          "Factors and multiples",
          "Number of factors",
          "Sum of factors",
          "Product of factors",
          "Remainder calculations",
          "Divisibility of large numbers"
        ]},
        { code: "1.C", title: "HCF and LCM", items: [
          "Prime factorization method",
          "Division method",
          "HCF and LCM of fractions",
          "Relationship between HCF and LCM",
          "Word problems",
          "Repeated events"
        ]},
        { code: "1.D", title: "Advanced number concepts", items: [
          "Unit digit",
          "Last two digits",
          "Cyclicity",
          "Remainder theorem basics",
          "Number of zeroes",
          "Trailing zeroes",
          "Perfect squares and cubes",
          "Square roots and cube roots",
          "Number formation"
        ]}
      ]
    },
    {
      id: "m2", num: "02", short: "Simplification", ...core,
      title: "Simplification",
      note: "Part 1 · Calculation and basic mathematics",
      intro: "BODMAS, fractions, powers, and the banking shortcuts used when a full calculation would cost too much time.",
      sections: [
        { code: "2.A", title: "Core simplification", items: [
          "BODMAS",
          "Addition and subtraction",
          "Multiplication and division",
          "Fractions",
          "Decimals",
          "Mixed fractions",
          "Recurring decimals",
          "Square and cube",
          "Square root and cube root",
          "Indices and powers",
          "Surds",
          "Exponents",
          "Negative powers",
          "Nested brackets",
          "Fraction simplification",
          "Complex calculations",
          "Missing value simplification",
          "Approximation",
          "Rounding off",
          "Decimal comparison",
          "Fraction comparison"
        ]},
        { code: "2.B", title: "Banking special preparation", items: [
          "Fast multiplication",
          "Fast division",
          "Approximation tricks",
          "Calculation shortcuts",
          "Vedic calculation techniques"
        ]}
      ]
    },
    {
      id: "m3", num: "03", short: "Percentage", ...core,
      title: "Percentage",
      note: "Part 1 · Calculation and basic mathematics",
      intro: "Percentage change is the language of DI, profit and loss, and population questions.",
      sections: [
        { code: "3.A", title: "Percentage", items: [
          "Basic percentage",
          "Fraction to percentage",
          "Percentage to fraction",
          "Decimal to percentage",
          "Percentage of a number",
          "Percentage increase",
          "Percentage decrease",
          "Successive percentage change",
          "Reverse percentage",
          "Percentage comparison",
          "Population increase and decrease",
          "Salary increment",
          "Income and expenditure",
          "Savings-based questions",
          "Marks and examination problems",
          "Election and voting problems",
          "Price and consumption",
          "Production-based percentage",
          "Percentage-based Data Interpretation"
        ]}
      ]
    },
    {
      id: "m4", num: "04", short: "Ratio", ...core,
      title: "Ratio and Proportion",
      note: "Part 1 · Calculation and basic mathematics",
      sections: [
        { code: "4.A", title: "Ratio and proportion", items: [
          "Basic ratio",
          "Equivalent ratio",
          "Simplification of ratios",
          "Compound ratio",
          "Duplicate ratio",
          "Triplicate ratio",
          "Sub-duplicate ratio",
          "Inverse ratio",
          "Direct proportion",
          "Inverse proportion",
          "Continued proportion",
          "Third proportional",
          "Fourth proportional",
          "Mean proportional",
          "Division of quantities in a ratio",
          "Age-based ratio",
          "Investment-based ratio",
          "Partnership ratio",
          "Income and expenditure ratio",
          "Mixture ratio",
          "Comparison of ratios"
        ]}
      ]
    },
    {
      id: "m5", num: "05", short: "Average", ...core,
      title: "Average",
      note: "Part 1 · Calculation and basic mathematics",
      sections: [
        { code: "5.A", title: "Average", items: [
          "Basic average",
          "Average of natural numbers",
          "Average of consecutive numbers",
          "Average of odd and even numbers",
          "Weighted average",
          "Combined average",
          "Group average",
          "Average age",
          "Average marks",
          "Average salary",
          "Average income",
          "Average expenditure",
          "Average speed",
          "Replacement problems",
          "Addition and removal of observations",
          "Missing observations",
          "Change in average",
          "Average-based DI"
        ]}
      ]
    },
    {
      id: "m6", num: "06", short: "Number Series", ...core,
      title: "Number Series",
      note: "Part 1 · Calculation and basic mathematics",
      sections: [
        { code: "6.A", title: "Number series", items: [
          "Addition-based series",
          "Subtraction-based series",
          "Multiplication-based series",
          "Division-based series",
          "Square series",
          "Cube series",
          "Prime number series",
          "Difference-based series",
          "Double difference series",
          "Alternate number series",
          "Mixed operation series",
          "Fraction series",
          "Decimal series",
          "Wrong number series",
          "Missing number series",
          "Pattern-based series",
          "Advanced number series"
        ]}
      ]
    },
    {
      id: "m7", num: "07", short: "Profit & Loss", ...arithmetic,
      title: "Profit, Loss and Discount",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "7.A", title: "Basic concepts", items: [
          "Cost Price",
          "Selling Price",
          "Marked Price",
          "Profit and loss",
          "Profit percentage",
          "Loss percentage",
          "Discount percentage"
        ]},
        { code: "7.B", title: "Advanced concepts", items: [
          "Successive discounts",
          "Equivalent discount",
          "Markup and discount",
          "Profit on marked price",
          "Profit on cost price",
          "False weight",
          "Dishonest shopkeeper",
          "Two articles with different profits",
          "Equal selling price problems",
          "Overall profit and loss",
          "Multiple transactions",
          "Buy one get one free",
          "Discount followed by profit",
          "Successive profit and loss"
        ]}
      ]
    },
    {
      id: "m8", num: "08", short: "Interest", ...arithmetic,
      title: "Simple Interest and Compound Interest",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "8.A", title: "Simple Interest", items: [
          "Principal",
          "Rate",
          "Time",
          "Amount",
          "SI formula",
          "Finding principal",
          "Finding rate",
          "Finding time",
          "SI-based word problems"
        ]},
        { code: "8.B", title: "Compound Interest", items: [
          "Annual compounding",
          "Half-yearly compounding",
          "Quarterly compounding",
          "Monthly compounding",
          "Different rates for different years",
          "Variable interest rates",
          "Depreciation",
          "Population growth",
          "Difference between SI and CI",
          "CI for 2 years and 3 years",
          "Installment-based problems",
          "Loan-based problems"
        ]}
      ]
    },
    {
      id: "m9", num: "09", short: "Time & Work", ...arithmetic,
      title: "Time and Work",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "9.A", title: "Time and work", items: [
          "Basic work concepts",
          "Work efficiency",
          "Individual work",
          "Combined work",
          "A and B working together",
          "A, B and C working together",
          "Work completion time",
          "Alternate-day work",
          "Efficiency comparison",
          "Work and wages",
          "Men, women and children",
          "Work based on hours",
          "Work based on days",
          "Pipes and cisterns",
          "Inlet and outlet pipes",
          "Leakage problems",
          "Multiple pipes",
          "Work with interruptions",
          "Work and payment distribution",
          "Advanced efficiency problems"
        ]}
      ]
    },
    {
      id: "m10", num: "10", short: "Speed", ...arithmetic,
      title: "Time, Speed and Distance",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "10.A", title: "Time, speed and distance", items: [
          "Basic speed, distance and time",
          "Unit conversion",
          "Average speed",
          "Relative speed",
          "Same-direction movement",
          "Opposite-direction movement",
          "Meeting-point problems",
          "Trains",
          "Train crossing a pole",
          "Train crossing a platform",
          "Two trains crossing",
          "Boats and streams",
          "Upstream and downstream",
          "Still-water speed",
          "Races",
          "Circular tracks",
          "Walking and running",
          "Stoppage-based problems",
          "Speed variation",
          "Time and distance comparison"
        ]}
      ]
    },
    {
      id: "m11", num: "11", short: "Mixture", ...arithmetic,
      title: "Mixture and Alligation",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "11.A", title: "Mixture and alligation", items: [
          "Basic mixture",
          "Ratio of ingredients",
          "Alligation rule",
          "Weighted average",
          "Milk and water",
          "Alcohol and water",
          "Replacement method",
          "Repeated replacement",
          "Mixing two or more solutions",
          "Concentration percentage",
          "Cost-based mixture",
          "Mixture and profit or loss",
          "Quantity-based mixtures",
          "Advanced alligation problems"
        ]}
      ]
    },
    {
      id: "m12", num: "12", short: "Partnership", ...arithmetic,
      title: "Partnership",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "12.A", title: "Partnership", items: [
          "Basic partnership",
          "Simple partnership",
          "Compound partnership",
          "Investment ratio",
          "Time-based investment",
          "Different investment periods",
          "Profit sharing",
          "Loss sharing",
          "Working partners",
          "Sleeping partners",
          "Salary and commission",
          "Capital withdrawal",
          "Additional investment",
          "Partnership-based ratio problems"
        ]}
      ]
    },
    {
      id: "m13", num: "13", short: "Ages", ...arithmetic,
      title: "Problems on Ages",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "13.A", title: "Problems on ages", items: [
          "Present age",
          "Past age",
          "Future age",
          "Age difference",
          "Ratio of ages",
          "Average age",
          "Parent-child age problems",
          "Family age problems",
          "Sibling age problems",
          "Age after a specified number of years",
          "Age before a specified number of years",
          "Combined age",
          "Age-based equations"
        ]}
      ]
    },
    {
      id: "m14", num: "14", short: "Pipes", ...arithmetic,
      title: "Pipes and Cisterns",
      note: "Part 2 · Complete banking arithmetic",
      sections: [
        { code: "14.A", title: "Pipes and cisterns", items: [
          "Filling pipes",
          "Emptying pipes",
          "Inlet and outlet",
          "Multiple inlet pipes",
          "Multiple outlet pipes",
          "Leakage",
          "Alternate opening and closing",
          "Different filling rates",
          "Combined pipe efficiency",
          "Tank filling and emptying problems"
        ]}
      ]
    },
    {
      id: "m15", num: "15", short: "Basic DI", ...di,
      title: "Basic Data Interpretation",
      note: "Part 3 · Highest priority for Prelims and Mains",
      intro: "Tables, bars, lines, pies, and mixed graphs. This is the block to keep revising until the arithmetic inside each set is automatic.",
      sections: [
        { code: "15.A", title: "Table DI", items: [
          "Simple table",
          "Double-entry table",
          "Multiple-row table",
          "Missing values",
          "Percentage-based table",
          "Ratio-based table",
          "Average-based table",
          "Comparison-based table"
        ]},
        { code: "15.B", title: "Bar Graph", items: [
          "Simple bar graph",
          "Double bar graph",
          "Multiple bar graph",
          "Horizontal bar graph",
          "Stacked bar graph",
          "Missing data bar graph",
          "Percentage comparison",
          "Difference and ratio calculations"
        ]},
        { code: "15.C", title: "Line Graph", items: [
          "Single line graph",
          "Multiple line graph",
          "Growth and decline",
          "Year-wise comparison",
          "Percentage change",
          "Average and ratio questions"
        ]},
        { code: "15.D", title: "Pie Chart", items: [
          "Single pie chart",
          "Double pie chart",
          "Multiple pie charts",
          "Percentage distribution",
          "Degree-based questions",
          "Ratio-based questions",
          "Missing percentage"
        ]},
        { code: "15.E", title: "Mixed Graph", items: [
          "Table and bar graph",
          "Table and pie chart",
          "Line and bar graph",
          "Bar and pie chart",
          "Multiple data sources"
        ]}
      ]
    },
    {
      id: "m16", num: "16", short: "Advanced DI", ...di,
      title: "Advanced Data Interpretation",
      note: "Part 3 · Mains",
      intro: "Caselets and arithmetic DI. The question formats at the end are the moves inside almost every mains set.",
      sections: [
        { code: "16.A", title: "Advanced DI types", items: [
          "Caselet DI",
          "Missing DI",
          "Arithmetic-based DI",
          "Percentage-based DI",
          "Ratio-based DI",
          "Average-based DI",
          "Profit and loss DI",
          "Population-based DI",
          "Income and expenditure DI",
          "Production and sales DI",
          "Investment-based DI",
          "Time and work DI",
          "Quantity comparison DI",
          "Variable-based DI",
          "Radar graph DI",
          "Funnel-based DI",
          "Tabular caselet",
          "Data sufficiency DI",
          "Approximation-based DI",
          "Multi-layer calculation DI"
        ]},
        { code: "16.B", title: "Advanced question formats", items: [
          "Find the missing value",
          "Compare two or more datasets",
          "Calculate the percentage difference",
          "Find the combined average",
          "Calculate the ratio of two categories",
          "Find the maximum or minimum value",
          "Calculate the change over multiple years"
        ]}
      ]
    },
    {
      id: "m17", num: "17", short: "Comparison", ...mains,
      title: "Quantity Comparison and Data Sufficiency",
      note: "Part 3 · Banking DI and Mains arithmetic",
      sections: [
        { code: "17.A", title: "Quantity Comparison", items: [
          "Quantity I versus Quantity II",
          "Percentage comparison",
          "Ratio comparison",
          "Average comparison",
          "Time and work comparison",
          "Interest comparison",
          "Equation-based comparison",
          "Inequality-based comparison"
        ]},
        { code: "17.B", title: "Data Sufficiency", items: [
          "One-statement problems",
          "Two-statement problems",
          "Three-statement problems",
          "Percentage-based",
          "Ratio-based",
          "Average-based",
          "Profit and loss-based",
          "Time and work-based",
          "Speed and distance-based",
          "Age-based",
          "Algebra-based"
        ]}
      ]
    },
    {
      id: "m18", num: "18", short: "Quadratics", ...mains,
      title: "Quadratic Equations",
      note: "Part 3 · Banking Mains",
      sections: [
        { code: "18.A", title: "Quadratic equations", items: [
          "Basic quadratic equation",
          "Standard form",
          "Factorization",
          "Roots of equations",
          "Sum of roots",
          "Product of roots",
          "Discriminant",
          "Nature of roots",
          "Comparison of roots",
          "Greater than and less than",
          "Relationship between two equations",
          "Multiple quadratic equations",
          "Missing variable questions"
        ]}
      ]
    },
    {
      id: "m19", num: "19", short: "Probability", ...mains,
      title: "Probability",
      note: "Part 3 · Banking Mains",
      sections: [
        { code: "19.A", title: "Probability", items: [
          "Basic probability",
          "Sample space",
          "Events",
          "Certain events",
          "Impossible events",
          "Complementary events",
          "Independent events",
          "Dependent events",
          "Mutually exclusive events",
          "Coins",
          "Dice",
          "Playing cards",
          "Selection-based probability",
          "Basic conditional probability"
        ]}
      ]
    },
    {
      id: "m20", num: "20", short: "P & C", ...mains,
      title: "Permutation and Combination",
      note: "Part 3 · Banking Mains",
      sections: [
        { code: "20.A", title: "Permutation and combination", items: [
          "Fundamental counting principle",
          "Factorials",
          "Permutations",
          "Combinations",
          "Arrangement of letters",
          "Arrangement of numbers",
          "Selection of people",
          "Selection of objects",
          "Repetition-based arrangements",
          "Circular arrangement basics",
          "Restricted arrangement",
          "Combination-based probability"
        ]}
      ]
    },
    {
      id: "m21", num: "21", short: "Word Problems", ...mains,
      title: "Advanced Arithmetic and Word Problems",
      note: "Part 3 · Mixed banking arithmetic",
      sections: [
        { code: "21.A", title: "Advanced word problems", items: [
          "Multiple-step percentage problems",
          "Combined ratio and average",
          "Profit and loss with discount",
          "Partnership with changing investments",
          "Work efficiency with wages",
          "Time and distance with relative speed",
          "Compound interest with variable rates",
          "Mixture and replacement",
          "Ages with equations",
          "Multiple-condition word problems"
        ]}
      ]
    },
    {
      id: "m22", num: "22", short: "Calculation", ...mains,
      title: "Advanced Calculation Techniques",
      note: "Part 3 · Speed for Prelims and DI",
      sections: [
        { code: "22.A", title: "Calculation techniques", items: [
          "Tables from 1–30",
          "Squares from 1–50",
          "Cubes from 1–30",
          "Fraction-to-percentage chart",
          "Multiplication shortcuts",
          "Division shortcuts",
          "Approximation techniques",
          "Fast square calculation",
          "Fast cube calculation",
          "Multiplication by 11, 25, 50, 125",
          "Decimal multiplication",
          "Percentage calculation shortcuts",
          "Ratio simplification shortcuts",
          "Calculation without a calculator"
        ]}
      ]
    },
    {
      id: "m23", num: "23", short: "Geometry", ...ssc,
      title: "Geometry for SSC",
      note: "Part 4 · Secondary preparation after banking DI",
      intro: "Prepare these after banking arithmetic and Data Interpretation are under control.",
      sections: [
        { code: "23.A", title: "Geometry", items: [
          "Lines and angles",
          "Parallel and perpendicular lines",
          "Triangle properties",
          "Triangle congruence",
          "Triangle similarity",
          "Pythagoras theorem",
          "Quadrilaterals",
          "Polygon properties",
          "Circle and chord",
          "Tangents and secants",
          "Cyclic quadrilaterals",
          "Coordinate geometry basics"
        ]}
      ]
    },
    {
      id: "m24", num: "24", short: "Mensuration", ...ssc,
      title: "Mensuration for SSC",
      note: "Part 4 · Secondary preparation",
      sections: [
        { code: "24.A", title: "2D mensuration", items: [
          "Square",
          "Rectangle",
          "Triangle",
          "Equilateral triangle",
          "Parallelogram",
          "Rhombus",
          "Trapezium",
          "Circle",
          "Semicircle",
          "Sector and segment",
          "Shaded areas"
        ]},
        { code: "24.B", title: "3D mensuration", items: [
          "Cube",
          "Cuboid",
          "Cylinder",
          "Cone",
          "Sphere",
          "Hemisphere",
          "Frustum",
          "Surface area",
          "Volume",
          "Melting and recasting"
        ]}
      ]
    },
    {
      id: "m25", num: "25", short: "Trigonometry", ...ssc,
      title: "Trigonometry for SSC",
      note: "Part 4 · Secondary preparation",
      sections: [
        { code: "25.A", title: "Trigonometry", items: [
          "Trigonometric ratios",
          "Sine, cosine and tangent",
          "Cotangent, secant and cosecant",
          "Standard values (0°, 30°, 45°, 60°, 90°)",
          "Trigonometric identities",
          "Complementary angles",
          "Heights and distances",
          "Angle of elevation",
          "Angle of depression"
        ]}
      ]
    },
    {
      id: "m26", num: "26", short: "SSC Numbers", ...ssc,
      title: "Advanced Number System for SSC",
      note: "Part 4 · Secondary preparation",
      sections: [
        { code: "26.A", title: "Advanced number system", items: [
          "Divisibility",
          "HCF and LCM",
          "Remainders",
          "Unit digit",
          "Last digit",
          "Factorials",
          "Number of factors",
          "Trailing zeroes",
          "Fractions and decimals",
          "Surds and indices",
          "Simplification"
        ]}
      ]
    },
    {
      id: "m27", num: "27", short: "Statistics", ...ssc,
      title: "Statistics and Basic Probability for SSC",
      note: "Part 4 · Secondary preparation",
      sections: [
        { code: "27.A", title: "Statistics and probability", items: [
          "Mean",
          "Median",
          "Mode",
          "Range",
          "Frequency distribution",
          "Tabulation",
          "Graph interpretation",
          "Basic probability"
        ]}
      ]
    }
  ]
};
