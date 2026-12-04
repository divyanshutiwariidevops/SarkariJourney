const ca = { track: "ca", phase: "ca", priority: "critical", priorityLabel: "Banking Mains" };
const bank = { track: "banking", phase: "banking", priority: "very-high", priorityLabel: "IBPS · SBI · RBI" };
const staticGk = { track: "static", phase: "static", priority: "very-high", priorityLabel: "SSC priority" };
const mp = { track: "mp", phase: "mp", priority: "senior", priorityLabel: "MP focus" };
const computer = { track: "computer", phase: "computer", priority: "high", priorityLabel: "Mains & RRB" };
const world = { track: "world", phase: "world", priority: "high", priorityLabel: "Organisations" };
const docs = { track: "world", phase: "docs", priority: "high", priorityLabel: "Documents" };

export const SYLLABUS = {
  outcomes: [
    "Treat current affairs as the highest-priority block for Banking Mains.",
    "Cover RBI, payments, and financial institutions for IBPS, SBI, and RBI.",
    "Learn every scheme, report, and institution with its year, body, and role.",
    "Give history, polity, geography, economy, and science the SSC time they need.",
    "Add Madhya Pradesh GK when the vacancy or state exam needs it.",
    "Keep computers, international organisations, and government documents as revision blocks."
  ],
  tracks: [
    { id: "all", label: "All modules" },
    { id: "ca", label: "Current affairs" },
    { id: "banking", label: "Banking awareness" },
    { id: "static", label: "Static GK" },
    { id: "mp", label: "Madhya Pradesh" },
    { id: "computer", label: "Computers" },
    { id: "world", label: "Organisations & reports" }
  ],
  phases: [
    { id: "ca", label: "Part 1 · Current affairs" },
    { id: "banking", label: "Part 2 · Banking awareness" },
    { id: "static", label: "Part 3 · Static GK" },
    { id: "mp", label: "Part 4 · Madhya Pradesh" },
    { id: "computer", label: "Part 5 · Computer knowledge" },
    { id: "world", label: "Part 6 · International organisations" },
    { id: "docs", label: "Part 7 · Government documents" }
  ],
  modules: [
    {
      id: "m1", num: "01", short: "National CA", ...ca,
      title: "National Current Affairs",
      note: "Part 1 · Highest priority for Banking Mains",
      intro: "Government decisions, appointments, and court developments. Revise this block more often than static GK.",
      sections: [
        { code: "1.A", title: "National current affairs", items: [
          "Central Government announcements",
          "New government policies",
          "Government decisions",
          "National missions",
          "National development projects",
          "New bills and acts",
          "Cabinet approvals",
          "Important committees",
          "National-level appointments",
          "Important resignations",
          "Major infrastructure projects",
          "National events and summits",
          "Census-related developments",
          "Important Supreme Court judgments",
          "Important constitutional developments",
          "National awards and honours"
        ]}
      ]
    },
    {
      id: "m2", num: "02", short: "International", ...ca,
      title: "International Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "2.A", title: "International current affairs", items: [
          "International political developments",
          "International agreements",
          "Bilateral relations",
          "Multilateral relations",
          "International conflicts and diplomacy",
          "Important global summits",
          "International organisations",
          "International conferences",
          "Global economic developments",
          "International treaties",
          "Important foreign appointments",
          "Global climate agreements",
          "International cooperation programmes"
        ]}
      ]
    },
    {
      id: "m3", num: "03", short: "Banking CA", ...ca,
      title: "Banking and Financial Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "3.A", title: "Banking and financial current affairs", items: [
          "RBI announcements",
          "Repo rate changes",
          "Monetary policy decisions",
          "RBI monetary policy committee meetings",
          "CRR and SLR changes",
          "Bank rate",
          "Monetary policy framework",
          "Banking regulations",
          "New banking guidelines",
          "Digital banking developments",
          "New payment systems",
          "UPI developments",
          "NPCI announcements",
          "New banking partnerships",
          "Bank mergers and acquisitions",
          "NPA-related developments",
          "Financial inclusion",
          "New financial products",
          "Banking fraud and cybersecurity developments"
        ]}
      ]
    },
    {
      id: "m4", num: "04", short: "Economy CA", ...ca,
      title: "Economy and Business Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "4.A", title: "Economy and business", items: [
          "GDP growth",
          "Inflation",
          "CPI and WPI",
          "Fiscal deficit",
          "Current account deficit",
          "Foreign exchange reserves",
          "Balance of payments",
          "Industrial production",
          "Manufacturing growth",
          "Employment and unemployment",
          "Foreign Direct Investment",
          "Foreign Institutional Investment",
          "Export and import developments",
          "Government borrowing",
          "Economic growth forecasts",
          "Stock market developments",
          "Important business mergers",
          "Major corporate appointments",
          "Startup ecosystem",
          "Unicorn companies"
        ]}
      ]
    },
    {
      id: "m5", num: "05", short: "Schemes", ...ca,
      title: "Government Schemes and Programmes",
      note: "Part 1 · Current affairs",
      intro: "For every scheme, remember launch year, ministry, objective, beneficiaries, eligibility, funding pattern, and important features.",
      sections: [
        { code: "5.A", title: "Schemes and programmes", items: [
          "Central government schemes",
          "State government schemes",
          "Financial inclusion schemes",
          "Agriculture schemes",
          "Women empowerment schemes",
          "Education schemes",
          "Health schemes",
          "Employment schemes",
          "Skill development schemes",
          "Housing schemes",
          "Pension schemes",
          "Insurance schemes",
          "Social security schemes",
          "Rural development schemes",
          "Digital India initiatives",
          "Entrepreneurship schemes",
          "Youth development schemes"
        ]},
        { code: "5.B", title: "What to remember for every scheme", items: [
          "Launch year",
          "Ministry",
          "Main objective",
          "Beneficiaries",
          "Eligibility",
          "Funding pattern",
          "Important features"
        ]}
      ]
    },
    {
      id: "m6", num: "06", short: "Appointments", ...ca,
      title: "Appointments and Resignations",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "6.A", title: "Appointments and resignations", items: [
          "President and Vice President",
          "Prime Minister and Union Ministers",
          "Governors and Chief Ministers",
          "Chief Justice of India",
          "Supreme Court appointments",
          "Election Commission appointments",
          "RBI Governor and Deputy Governors",
          "PSU bank chairpersons",
          "International organisation heads",
          "UN appointments",
          "IMF and World Bank appointments",
          "CEOs and MDs of major companies",
          "Defence chiefs",
          "Important state appointments"
        ]}
      ]
    },
    {
      id: "m7", num: "07", short: "Awards", ...ca,
      title: "Awards and Honours",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "7.A", title: "Awards and honours", items: [
          "Bharat Ratna",
          "Padma Awards",
          "Nobel Prize",
          "Booker Prize",
          "International Booker Prize",
          "Ramon Magsaysay Award",
          "Pulitzer Prize",
          "Dadasaheb Phalke Award",
          "National Film Awards",
          "Sports awards",
          "Gallantry awards",
          "International peace awards",
          "Science and technology awards",
          "Literary awards",
          "Environmental awards"
        ]}
      ]
    },
    {
      id: "m8", num: "08", short: "Sports", ...ca,
      title: "Sports Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "8.A", title: "Sports", items: [
          "Cricket tournaments",
          "FIFA World Cup",
          "Olympic Games",
          "Paralympic Games",
          "Asian Games",
          "Commonwealth Games",
          "Hockey tournaments",
          "Badminton championships",
          "Tennis Grand Slams",
          "Chess championships",
          "Football leagues",
          "Athletics championships",
          "National sports events",
          "Important players",
          "Tournament winners",
          "Records and achievements",
          "Sports awards",
          "Venues and host countries"
        ]}
      ]
    },
    {
      id: "m9", num: "09", short: "Defence", ...ca,
      title: "Defence Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "9.A", title: "Defence", items: [
          "Indian Army developments",
          "Indian Navy developments",
          "Indian Air Force developments",
          "Defence exercises",
          "Joint military exercises",
          "Missile tests",
          "Defence agreements",
          "New military equipment (general awareness)",
          "Defence procurement",
          "Indigenous defence projects",
          "DRDO achievements",
          "Important defence appointments",
          "Coast Guard developments",
          "Military operations and missions"
        ]}
      ]
    },
    {
      id: "m10", num: "10", short: "Science CA", ...ca,
      title: "Science and Technology Current Affairs",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "10.A", title: "Science and technology", items: [
          "ISRO missions",
          "Space exploration",
          "Satellite launches",
          "Chandrayaan missions",
          "Gaganyaan programme",
          "NASA missions",
          "Artificial Intelligence",
          "Machine Learning",
          "Robotics",
          "Quantum computing",
          "Semiconductor industry",
          "Biotechnology",
          "Medical research",
          "Nuclear energy",
          "Renewable energy",
          "Cybersecurity",
          "5G and 6G developments",
          "Important scientific discoveries"
        ]}
      ]
    },
    {
      id: "m11", num: "11", short: "Reports", ...ca,
      title: "Reports and Indexes",
      note: "Part 1 · Current affairs",
      intro: "For each report, learn the publishing organisation, India's rank where applicable, the top-ranked country, and important findings.",
      sections: [
        { code: "11.A", title: "Reports and indexes", items: [
          "Human Development Index",
          "Global Innovation Index",
          "Global Hunger Index",
          "World Happiness Report",
          "Global Gender Gap Report",
          "Ease of Doing Business (historical awareness)",
          "World Economic Outlook",
          "Global Competitiveness reports",
          "Corruption Perceptions Index",
          "Environmental Performance Index",
          "SDG Index",
          "India economic reports",
          "NITI Aayog reports",
          "RBI reports",
          "World Bank reports",
          "IMF reports"
        ]},
        { code: "11.B", title: "What to learn for each report", items: [
          "Publishing organisation",
          "India's rank where applicable",
          "Top-ranked country",
          "Important findings"
        ]}
      ]
    },
    {
      id: "m12", num: "12", short: "Days", ...ca,
      title: "Important Days and Themes",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "12.A", title: "Days and themes", items: [
          "National days",
          "International days",
          "United Nations observances",
          "Environment-related days",
          "Health-related days",
          "Science-related days",
          "Banking-related days",
          "Education-related days",
          "Women-related days",
          "Important historical anniversaries",
          "Annual themes and slogans"
        ]}
      ]
    },
    {
      id: "m13", num: "13", short: "Books", ...ca,
      title: "Books and Authors",
      note: "Part 1 · Current affairs",
      sections: [
        { code: "13.A", title: "Books and authors", items: [
          "Recently published books",
          "Autobiographies",
          "Biographies",
          "Books by Indian authors",
          "Books by international authors",
          "Award-winning books",
          "Political books",
          "Economic books",
          "Sports biographies",
          "Important literary works"
        ]}
      ]
    },
    {
      id: "m14", num: "14", short: "Banking System", ...bank,
      title: "Indian Banking System",
      note: "Part 2 · Very important for IBPS, SBI and RBI",
      sections: [
        { code: "14.1", title: "Banking fundamentals", items: [
          "Meaning of banking",
          "Functions of banks",
          "Types of banks",
          "Commercial banks",
          "Public sector banks",
          "Private sector banks",
          "Foreign banks",
          "Regional Rural Banks",
          "Cooperative banks",
          "Small Finance Banks",
          "Payments Banks",
          "Development banks",
          "Scheduled and non-scheduled banks"
        ]},
        { code: "14.2", title: "Banking structure", items: [
          "RBI",
          "Public sector banks",
          "Private sector banks",
          "Regional Rural Banks",
          "Cooperative banking structure",
          "NABARD",
          "SIDBI",
          "EXIM Bank",
          "NHB",
          "DICGC"
        ]},
        { code: "14.3", title: "Banking functions", items: [
          "Deposits",
          "Savings accounts",
          "Current accounts",
          "Fixed deposits",
          "Recurring deposits",
          "Loans and advances",
          "Overdraft",
          "Cash credit",
          "Bank guarantees",
          "Letters of credit",
          "Remittances",
          "Cheque clearing"
        ]}
      ]
    },
    {
      id: "m15", num: "15", short: "RBI", ...bank,
      title: "Reserve Bank of India (RBI)",
      note: "Part 2 · Banking awareness",
      sections: [
        { code: "15.A", title: "Reserve Bank of India", items: [
          "History of RBI",
          "Establishment of RBI",
          "RBI Act 1934",
          "Nationalisation of RBI",
          "RBI headquarters",
          "RBI functions",
          "Monetary policy",
          "Monetary Policy Committee",
          "Repo rate",
          "Reverse repo rate",
          "Standing Deposit Facility",
          "Marginal Standing Facility",
          "Bank rate",
          "Cash Reserve Ratio",
          "Statutory Liquidity Ratio",
          "Open Market Operations",
          "Liquidity Adjustment Facility",
          "Inflation targeting",
          "Foreign exchange management",
          "Currency issuance",
          "Banking supervision",
          "RBI digital initiatives",
          "RBI Integrated Ombudsman Scheme"
        ]}
      ]
    },
    {
      id: "m16", num: "16", short: "Accounts", ...bank,
      title: "Banking Instruments and Accounts",
      note: "Part 2 · Banking awareness",
      sections: [
        { code: "16.A", title: "Instruments and accounts", items: [
          "Savings account",
          "Current account",
          "Fixed deposit",
          "Recurring deposit",
          "Demat account",
          "NRI accounts",
          "NRE account",
          "NRO account",
          "FCNR account",
          "Basic Savings Bank Deposit Account",
          "KYC",
          "CKYC",
          "Nomination",
          "Joint accounts",
          "Account maintenance",
          "Minimum balance",
          "Deposit insurance",
          "DICGC coverage"
        ]}
      ]
    },
    {
      id: "m17", num: "17", short: "Payments", ...bank,
      title: "Digital Banking and Payment Systems",
      note: "Part 2 · Banking awareness",
      sections: [
        { code: "17.A", title: "Digital banking and payments", items: [
          "UPI",
          "IMPS",
          "NEFT",
          "RTGS",
          "AEPS",
          "USSD banking",
          "RuPay",
          "BHIM",
          "NPCI",
          "NACH",
          "BBPS",
          "FASTag",
          "Debit cards",
          "Credit cards",
          "Prepaid cards",
          "Mobile banking",
          "Internet banking",
          "Digital wallets",
          "Tokenisation",
          "Contactless payments",
          "Digital rupee (CBDC)",
          "Payment security",
          "Two-factor authentication",
          "Banking fraud prevention"
        ]}
      ]
    },
    {
      id: "m18", num: "18", short: "Institutions", ...bank,
      title: "Financial Institutions",
      note: "Part 2 · Banking awareness",
      intro: "For each institution, learn its headquarters, establishment year, major functions, and regulatory role.",
      sections: [
        { code: "18.A", title: "Financial institutions", items: [
          "RBI",
          "NABARD",
          "SIDBI",
          "SEBI",
          "IRDAI",
          "PFRDA",
          "NHB",
          "EXIM Bank",
          "DICGC",
          "NPCI",
          "IMF",
          "World Bank",
          "Asian Development Bank",
          "Asian Infrastructure Investment Bank",
          "New Development Bank",
          "BIS",
          "Financial Stability Board"
        ]},
        { code: "18.B", title: "What to learn for each institution", items: [
          "Headquarters",
          "Establishment year",
          "Major functions",
          "Regulatory role"
        ]}
      ]
    },
    {
      id: "m19", num: "19", short: "Terminology", ...bank,
      title: "Banking Terminology",
      note: "Part 2 · Banking awareness",
      sections: [
        { code: "19.A", title: "Banking terminology", items: [
          "NPA",
          "Gross NPA",
          "Net NPA",
          "CASA",
          "CRAR",
          "Basel norms",
          "Capital adequacy",
          "Priority Sector Lending",
          "Financial inclusion",
          "Provisioning",
          "Write-off",
          "Loan restructuring",
          "Credit rating",
          "CIBIL",
          "SARFAESI Act",
          "Banking Ombudsman",
          "Asset reconstruction company",
          "Microfinance",
          "MUDRA",
          "Repo and reverse repo",
          "Liquidity",
          "Yield",
          "Bond",
          "Treasury bills"
        ]}
      ]
    },
    {
      id: "m20", num: "20", short: "Markets", ...bank,
      title: "Financial Markets and Instruments",
      note: "Part 2 · Banking awareness",
      sections: [
        { code: "20.A", title: "Markets and instruments", items: [
          "Money market",
          "Capital market",
          "Primary market",
          "Secondary market",
          "Stock exchanges",
          "NSE and BSE",
          "IPO",
          "FPO",
          "Mutual funds",
          "Equity",
          "Debt instruments",
          "Government securities",
          "Treasury bills",
          "Commercial paper",
          "Certificate of deposit",
          "Bonds",
          "Debentures",
          "Derivatives",
          "Futures",
          "Options",
          "Foreign exchange market"
        ]}
      ]
    },
    {
      id: "m21", num: "21", short: "History", ...staticGk,
      title: "Indian History",
      note: "Part 3 · Static GK, very high priority for SSC",
      sections: [
        { code: "21.A", title: "Ancient history", items: [
          "Indus Valley Civilisation",
          "Harappan Civilisation",
          "Vedic Period",
          "Early Vedic Period",
          "Later Vedic Period",
          "Buddhism",
          "Jainism",
          "Mahajanapadas",
          "Mauryan Empire",
          "Chandragupta Maurya",
          "Ashoka",
          "Gupta Empire",
          "Post-Gupta Period",
          "Sangam Age",
          "Ancient Indian literature",
          "Ancient education centres",
          "Important historical monuments"
        ]},
        { code: "21.B", title: "Medieval history", items: [
          "Delhi Sultanate",
          "Slave Dynasty",
          "Khilji Dynasty",
          "Tughlaq Dynasty",
          "Sayyid Dynasty",
          "Lodi Dynasty",
          "Mughal Empire",
          "Babur",
          "Humayun",
          "Akbar",
          "Jahangir",
          "Shah Jahan",
          "Aurangzeb",
          "Vijayanagara Empire",
          "Bahmani Kingdom",
          "Maratha Empire",
          "Shivaji Maharaj",
          "Bhakti Movement",
          "Sufi Movement",
          "Important medieval literature"
        ]},
        { code: "21.C", title: "Modern history", items: [
          "Arrival of Europeans in India",
          "Portuguese",
          "Dutch",
          "French",
          "British East India Company",
          "Battle of Plassey",
          "Battle of Buxar",
          "Governor Generals",
          "British administrative policies",
          "Revolt of 1857",
          "Social and religious reform movements",
          "Brahmo Samaj",
          "Arya Samaj",
          "Ramakrishna Mission",
          "Indian National Congress",
          "Partition of Bengal",
          "Swadeshi Movement",
          "Home Rule Movement",
          "Non-Cooperation Movement",
          "Civil Disobedience Movement",
          "Quit India Movement",
          "Revolutionary movements",
          "Subhas Chandra Bose",
          "Mahatma Gandhi",
          "Important freedom fighters",
          "Indian Independence Act 1947"
        ]}
      ]
    },
    {
      id: "m22", num: "22", short: "Polity", ...staticGk,
      title: "Indian Polity and Constitution",
      note: "Part 3 · Static GK",
      sections: [
        { code: "22.A", title: "Constitution fundamentals", items: [
          "Making of the Indian Constitution",
          "Constituent Assembly",
          "Drafting Committee",
          "Sources of Constitution",
          "Preamble",
          "Features of Indian Constitution",
          "Union and its Territory",
          "Citizenship",
          "Fundamental Rights",
          "Directive Principles of State Policy",
          "Fundamental Duties",
          "Constitutional amendments",
          "Schedules of Constitution",
          "Important constitutional articles",
          "Basic Structure Doctrine"
        ]},
        { code: "22.B", title: "Union government", items: [
          "President",
          "Vice President",
          "Prime Minister",
          "Council of Ministers",
          "Parliament",
          "Lok Sabha",
          "Rajya Sabha",
          "Speaker",
          "Parliamentary committees",
          "Law-making process",
          "Budget procedure",
          "Money Bill",
          "Constitutional amendment procedure"
        ]},
        { code: "22.C", title: "State government", items: [
          "Governor",
          "Chief Minister",
          "State Council of Ministers",
          "State Legislature",
          "Legislative Assembly",
          "Legislative Council",
          "High Courts",
          "State administration"
        ]},
        { code: "22.D", title: "Judiciary", items: [
          "Supreme Court",
          "High Courts",
          "District Courts",
          "Judicial review",
          "Judicial activism",
          "Public Interest Litigation",
          "Writs",
          "Appointment of judges",
          "Removal of judges"
        ]},
        { code: "22.E", title: "Constitutional and statutory bodies", items: [
          "Election Commission",
          "UPSC",
          "State Public Service Commissions",
          "Finance Commission",
          "CAG",
          "Attorney General",
          "National Human Rights Commission",
          "Central Vigilance Commission",
          "Central Information Commission",
          "Lokpal and Lokayukta"
        ]},
        { code: "22.F", title: "Other polity topics", items: [
          "Panchayati Raj",
          "Municipalities",
          "Emergency provisions",
          "Centre-State relations",
          "Anti-defection law",
          "Constitutional amendments",
          "Important political acts"
        ]}
      ]
    },
    {
      id: "m23", num: "23", short: "Geography", ...staticGk,
      title: "Indian Geography",
      note: "Part 3 · Static GK",
      sections: [
        { code: "23.A", title: "Physical geography", items: [
          "Earth and its structure",
          "Latitude and longitude",
          "Rotation and revolution",
          "Day and night",
          "Seasons",
          "Interior of the Earth",
          "Rocks and minerals",
          "Mountains",
          "Plateaus",
          "Plains",
          "Volcanoes",
          "Earthquakes",
          "Ocean currents",
          "Tides",
          "Atmosphere",
          "Weather and climate"
        ]},
        { code: "23.B", title: "Indian geography", items: [
          "Location of India",
          "States and Union Territories",
          "Neighbouring countries",
          "Physical divisions of India",
          "Himalayas",
          "Northern Plains",
          "Peninsular Plateau",
          "Coastal Plains",
          "Indian Islands",
          "Rivers and tributaries",
          "Lakes",
          "Dams",
          "Waterfalls",
          "Mountain passes",
          "Glaciers",
          "Soil types",
          "Climate of India",
          "Monsoon",
          "Natural vegetation",
          "Wildlife sanctuaries",
          "National parks",
          "Biosphere reserves"
        ]},
        { code: "23.C", title: "Economic geography", items: [
          "Agriculture",
          "Major crops",
          "Irrigation",
          "Minerals",
          "Coal and petroleum",
          "Industries",
          "Power generation",
          "Transportation",
          "Ports",
          "Trade routes",
          "Population distribution",
          "Census",
          "Urbanisation"
        ]}
      ]
    },
    {
      id: "m24", num: "24", short: "Economy", ...staticGk,
      title: "Indian Economy",
      note: "Part 3 · Static GK",
      sections: [
        { code: "24.A", title: "Indian economy", items: [
          "Meaning of economics",
          "Microeconomics",
          "Macroeconomics",
          "National income",
          "GDP",
          "GNP",
          "NNP",
          "Per capita income",
          "Economic growth",
          "Economic development",
          "Inflation",
          "Deflation",
          "Stagflation",
          "Fiscal policy",
          "Monetary policy",
          "Union Budget",
          "Fiscal deficit",
          "Revenue deficit",
          "Primary deficit",
          "Direct taxes",
          "Indirect taxes",
          "GST",
          "Income tax",
          "Corporate tax",
          "Public expenditure",
          "Public debt",
          "Poverty",
          "Unemployment",
          "Banking system",
          "Agriculture economy",
          "Industrial economy",
          "Service sector",
          "Economic reforms of 1991",
          "Five-Year Plans (historical)",
          "NITI Aayog",
          "Economic Survey"
        ]}
      ]
    },
    {
      id: "m25", num: "25", short: "Science", ...staticGk,
      title: "General Science",
      note: "Part 3 · Static GK",
      sections: [
        { code: "25.A", title: "Physics", items: [
          "Units and measurements",
          "Motion",
          "Speed and velocity",
          "Acceleration",
          "Force",
          "Newton's laws",
          "Work, power and energy",
          "Gravitation",
          "Pressure",
          "Density",
          "Heat and temperature",
          "Thermodynamics basics",
          "Sound",
          "Waves",
          "Light",
          "Reflection",
          "Refraction",
          "Mirrors and lenses",
          "Electricity",
          "Electric current",
          "Resistance",
          "Magnetism",
          "Electromagnetic induction",
          "Modern physics basics",
          "Nuclear energy",
          "Solar energy"
        ]},
        { code: "25.B", title: "Chemistry", items: [
          "Matter",
          "States of matter",
          "Elements and compounds",
          "Atoms and molecules",
          "Atomic structure",
          "Periodic table",
          "Chemical bonding",
          "Acids, bases and salts",
          "Metals and non-metals",
          "Chemical reactions",
          "Oxidation and reduction",
          "Chemical equations",
          "Carbon compounds",
          "Hydrocarbons",
          "Polymers",
          "Fertilisers",
          "Fuels",
          "Alloys",
          "Everyday chemistry",
          "Environmental chemistry"
        ]},
        { code: "25.C", title: "Biology", items: [
          "Cell structure",
          "Cell organelles",
          "Tissues",
          "Plant anatomy",
          "Photosynthesis",
          "Respiration",
          "Human digestive system",
          "Respiratory system",
          "Circulatory system",
          "Nervous system",
          "Excretory system",
          "Reproductive system",
          "Endocrine system",
          "Blood and immunity",
          "Vitamins and minerals",
          "Human diseases",
          "Microorganisms",
          "Genetics",
          "Evolution",
          "Ecology",
          "Biodiversity",
          "Plant and animal classification",
          "Nutrition"
        ]}
      ]
    },
    {
      id: "m26", num: "26", short: "Environment", ...staticGk,
      title: "Environment and Ecology",
      note: "Part 3 · Static GK",
      sections: [
        { code: "26.A", title: "Environment and ecology", items: [
          "Ecosystem",
          "Food chain",
          "Food web",
          "Energy flow",
          "Biodiversity",
          "Conservation",
          "National parks",
          "Wildlife sanctuaries",
          "Biosphere reserves",
          "Endangered species",
          "Climate change",
          "Global warming",
          "Greenhouse effect",
          "Ozone depletion",
          "Air pollution",
          "Water pollution",
          "Soil pollution",
          "Waste management",
          "Renewable energy",
          "Non-renewable energy",
          "Sustainable development",
          "Carbon footprint",
          "Environmental agreements",
          "Ramsar sites",
          "COP climate conferences"
        ]}
      ]
    },
    {
      id: "m27", num: "27", short: "MP GK", ...mp,
      title: "Madhya Pradesh General Knowledge",
      note: "Part 4 · Additional focus for MP vacancies and state exams",
      sections: [
        { code: "27.1", title: "MP history", items: [
          "Ancient history of Madhya Pradesh",
          "Avanti Mahajanapada",
          "Mauryan influence",
          "Gupta period",
          "Paramara dynasty",
          "Chandela dynasty",
          "Gond kingdoms",
          "Maratha influence",
          "British rule in Central India",
          "Freedom movement in MP",
          "Formation of Madhya Pradesh",
          "Reorganisation of MP",
          "Important historical personalities"
        ]},
        { code: "27.2", title: "MP geography", items: [
          "Location and boundaries",
          "Districts and divisions",
          "Major rivers",
          "Narmada River",
          "Chambal River",
          "Betwa River",
          "Son River",
          "Tapti River",
          "Major dams",
          "Mountain ranges",
          "Malwa Plateau",
          "Bundelkhand region",
          "Baghelkhand region",
          "Forests",
          "Soil types",
          "Climate",
          "Agriculture",
          "Minerals",
          "National parks",
          "Wildlife sanctuaries",
          "Tiger reserves"
        ]},
        { code: "27.3", title: "MP polity and administration", items: [
          "Governor",
          "Chief Minister",
          "State Cabinet",
          "Legislative Assembly",
          "High Court",
          "District administration",
          "Panchayati Raj",
          "Municipal administration",
          "State constitutional institutions",
          "Government departments"
        ]},
        { code: "27.4", title: "MP economy", items: [
          "Agriculture",
          "Major crops",
          "Industrial areas",
          "Mineral resources",
          "Power projects",
          "Tourism",
          "State budget",
          "State economic survey",
          "Government schemes",
          "Employment programmes",
          "Infrastructure development"
        ]},
        { code: "27.5", title: "MP culture", items: [
          "Folk dances",
          "Folk music",
          "Festivals",
          "Tribes",
          "Traditional art",
          "Handicrafts",
          "Languages and dialects",
          "Historical monuments",
          "Temples",
          "UNESCO-related heritage",
          "Famous personalities",
          "Literature"
        ]}
      ]
    },
    {
      id: "m28", num: "28", short: "Computers", ...computer,
      title: "Computer Fundamentals",
      note: "Part 5 · Important for Banking Mains and RRB Clerk Mains",
      sections: [
        { code: "28.A", title: "Computer fundamentals", items: [
          "Introduction to computers",
          "Characteristics of computers",
          "Generations of computers",
          "Types of computers",
          "Analog computers",
          "Digital computers",
          "Hybrid computers",
          "Desktop and laptop",
          "Computer architecture",
          "Input devices",
          "Output devices",
          "CPU",
          "ALU",
          "Control Unit",
          "Memory",
          "RAM and ROM",
          "Cache memory",
          "Primary and secondary storage",
          "Hard disk and SSD",
          "Binary number system",
          "Data representation",
          "Computer ports"
        ]}
      ]
    },
    {
      id: "m29", num: "29", short: "Software", ...computer,
      title: "Operating Systems and Software",
      note: "Part 5 · Computer knowledge",
      sections: [
        { code: "29.A", title: "Operating systems and software", items: [
          "Operating system fundamentals",
          "Windows",
          "Linux",
          "macOS",
          "Android",
          "iOS",
          "System software",
          "Application software",
          "Utility software",
          "Device drivers",
          "File management",
          "Folder management",
          "Booting",
          "Multitasking",
          "GUI and CLI",
          "Software installation",
          "Troubleshooting"
        ]}
      ]
    },
    {
      id: "m30", num: "30", short: "MS Office", ...computer,
      title: "MS Office and Productivity Tools",
      note: "Part 5 · Computer knowledge",
      sections: [
        { code: "30.A", title: "MS Office", items: [
          "MS Word",
          "Document formatting",
          "Tables",
          "Mail merge",
          "Headers and footers",
          "MS Excel",
          "Rows and columns",
          "Formulas",
          "Functions",
          "Charts",
          "Sorting and filtering",
          "MS PowerPoint",
          "Slides",
          "Transitions",
          "Animations",
          "Presentations",
          "Basic keyboard shortcuts"
        ]}
      ]
    },
    {
      id: "m31", num: "31", short: "Internet", ...computer,
      title: "Internet and Networking",
      note: "Part 5 · Computer knowledge",
      sections: [
        { code: "31.A", title: "Internet and networking", items: [
          "Internet fundamentals",
          "World Wide Web",
          "Websites and webpages",
          "Web browsers",
          "Search engines",
          "URL",
          "HTTP and HTTPS",
          "IP address",
          "DNS",
          "Domain names",
          "LAN",
          "MAN",
          "WAN",
          "PAN",
          "Network topology",
          "Routers and switches",
          "Modem",
          "Wi-Fi",
          "Bluetooth",
          "Cloud computing",
          "Email",
          "FTP",
          "Client-server model"
        ]}
      ]
    },
    {
      id: "m32", num: "32", short: "Cybersecurity", ...computer,
      title: "Cybersecurity",
      note: "Part 5 · Computer knowledge",
      sections: [
        { code: "32.A", title: "Cybersecurity", items: [
          "Computer viruses",
          "Worms",
          "Trojan horses",
          "Ransomware",
          "Spyware",
          "Malware",
          "Phishing",
          "Smishing",
          "Vishing",
          "Identity theft",
          "Password security",
          "Encryption",
          "Decryption",
          "Authentication",
          "Firewall",
          "Antivirus",
          "Digital signatures",
          "Two-factor authentication",
          "Secure banking practices",
          "Cybercrime awareness"
        ]}
      ]
    },
    {
      id: "m33", num: "33", short: "Databases", ...computer,
      title: "Database and Programming Basics",
      note: "Part 5 · Computer knowledge",
      sections: [
        { code: "33.A", title: "Database and programming basics", items: [
          "Database fundamentals",
          "DBMS",
          "RDBMS",
          "Tables",
          "Rows and columns",
          "Primary keys",
          "Foreign keys",
          "SQL basics",
          "Data types",
          "Algorithms",
          "Flowcharts",
          "Programming languages",
          "Compiler and interpreter",
          "High-level and low-level languages",
          "HTML basics",
          "Binary and hexadecimal basics"
        ]}
      ]
    },
    {
      id: "m34", num: "34", short: "Organisations", ...world,
      title: "International Organisations",
      note: "Part 6 · Important international organisations",
      intro: "For every organisation, study establishment year, headquarters, member countries, current head, main objectives, and India's membership or role.",
      sections: [
        { code: "34.A", title: "United Nations", items: [
          "UN establishment and objectives",
          "UN General Assembly",
          "UN Security Council",
          "UN Secretariat",
          "International Court of Justice",
          "WHO",
          "UNESCO",
          "UNICEF",
          "UNDP",
          "UNHCR",
          "FAO",
          "ILO",
          "WMO"
        ]},
        { code: "34.B", title: "Financial organisations", items: [
          "International Monetary Fund",
          "World Bank",
          "International Finance Corporation",
          "International Development Association",
          "Asian Development Bank",
          "Asian Infrastructure Investment Bank",
          "New Development Bank",
          "Bank for International Settlements",
          "Financial Action Task Force",
          "World Trade Organization",
          "OECD"
        ]},
        { code: "34.C", title: "Regional organisations", items: [
          "SAARC",
          "ASEAN",
          "BRICS",
          "G20",
          "G7",
          "European Union",
          "African Union",
          "SCO",
          "QUAD",
          "OPEC",
          "NATO",
          "Commonwealth"
        ]},
        { code: "34.D", title: "What to study for every organisation", items: [
          "Establishment year",
          "Headquarters",
          "Member countries",
          "Current head",
          "Main objectives",
          "India's membership or role"
        ]}
      ]
    },
    {
      id: "m35", num: "35", short: "Publications", ...docs,
      title: "Reports, Surveys and Government Publications",
      note: "Part 7 · Important government and economic documents",
      sections: [
        { code: "35.A", title: "Reports and publications", items: [
          "Union Budget",
          "Economic Survey",
          "RBI Annual Report",
          "RBI Financial Stability Report",
          "Monetary Policy Report",
          "State Budget",
          "State Economic Survey",
          "NITI Aayog reports",
          "National Family Health Survey",
          "Census reports",
          "Periodic Labour Force Survey",
          "National Statistical publications",
          "World Development Report",
          "World Economic Outlook",
          "Global Financial Stability Report",
          "Human Development Report",
          "Sustainable Development Goals reports"
        ]}
      ]
    },
    {
      id: "m36", num: "36", short: "Policies", ...docs,
      title: "Government Policies and Constitutional Developments",
      note: "Part 7 · Important government and economic documents",
      sections: [
        { code: "36.A", title: "Policies and constitutional developments", items: [
          "Important constitutional amendments",
          "New Acts and Bills",
          "Major Supreme Court judgments",
          "New government policies",
          "Important parliamentary developments",
          "Centre-State relations",
          "Major administrative reforms",
          "New regulatory guidelines",
          "Important government committees",
          "Major public-sector reforms"
        ]}
      ]
    }
  ]
};
