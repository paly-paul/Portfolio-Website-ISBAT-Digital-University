/* Certificate programmes. Source: "ISBAT Digital - Certificate Programs Outline.pdf", Certificate_Programs.md and
   International_Hospitality_Operation.md (31 Dec 2026). Credit-transfer values are PLANNED and need regulator and
   university approval. In Next.js this moves to the content layer / CMS. */
window.CERT_RULES = {
  hours: 30, credits: 2, hoursPerCredit: 15,
  split: { video: 6, ebook: 9, project: 14, exam: 1 },
  fee: 'USD 50'
};
window.CERTS = {
  'international-business-operations': {
    slug: 'international-business-operations', n: 1,
    title: 'Certificate in International Business Operations',
    short: 'International Business Operations', topic: 'Business',
    seoTitle: 'Free Online Certificate in International Business Operations | ISBAT',
    meta: 'Learn export-import procedures, logistics and trade finance online for free. Take a 1-hour exam for a professional certificate and 2 planned credits towards the BBA in International Business.',
    intro: 'Understand how goods and money move across borders: trade rules, customs and documents, logistics and trade finance. Finish with a mini project that plans an export-import operation for a real product.',
    who: ['Working in or near trade, sales, logistics or procurement', 'Starting an import or export business', 'Thinking about a degree in business and want to try it first'],
    degree: 'bba', degreeName: 'BBA in International Business',
    unit: { code: 'BIB3229', name: 'Import & Export Management', sem: 6, credits: 4 }, credit: '2 of 4 credits (50%)',
    modules: [
      ['Foundations of International Trade', 'Trade basics, INCOTERMS, export-import documentation', 2, 1, ['Introduction to Global Trade and Commerce', 'Modes of Entry into International Markets', 'INCOTERMS and Their Application', 'Export-Import Documentation Essentials', 'Role of Trade Agreements and Tariffs', 'Key International Trade Organizations']],
      ['Export-Import Procedures & Compliance', 'Customs clearance, licensing, regulatory compliance', 3, 2, ['Customs Clearance Procedures', 'Export and Import Licensing', 'Regulatory Compliance and Trade Sanctions', 'Harmonized System (HS) Codes and Classification', 'Role of Freight Forwarders and Customs Brokers', 'Common Trade Compliance Risks'], true],
      ['Logistics & Supply Chain in Global Trade', 'Freight forwarding, warehousing, distribution channels', 2, 2, ['International Freight Forwarding Options', 'Containerization and Cargo Handling', 'Warehousing and Inventory in Global Trade', 'Distribution Channel Strategies', 'Incoterms and Logistics Cost Allocation', 'Technology in Global Supply Chains']],
      ['Trade Finance & Risk Management', 'Letters of credit, forex risk, trade insurance', 2, 1, ['Methods of International Payment', 'Letters of Credit and Bank Guarantees', 'Foreign Exchange Risk in Trade', 'Export Credit Insurance', 'Trade Finance Instruments', 'Managing Political and Commercial Risk']]
    ],
    project: 'Design an export-import operations plan for a product entering a new international market.'
  },
  'ai-and-data-science': {
    slug: 'ai-and-data-science', n: 2,
    title: 'Certificate in AI and Data Science',
    short: 'AI and Data Science', topic: 'Technology',
    seoTitle: 'Free Online Certificate in AI and Data Science | ISBAT',
    meta: 'Learn the data science lifecycle, statistics and core algorithms online for free. Take a 1-hour exam for a professional certificate and 2 planned credits towards the MSc in Information Technology.',
    intro: 'Build a working grounding in data science and AI: the lifecycle, the statistics behind it, the core algorithms and a first look at neural networks, NLP and computer vision. Finish by applying an algorithm to a real or semi-real dataset.',
    who: ['Analysts, developers and engineers moving into data', 'Graduates who want a clear first step into AI', 'Anyone considering the MSc in Information Technology'],
    degree: 'msc-it', degreeName: 'MSc in Information Technology (Data Engineering)',
    unit: { code: 'MSDE2233', name: 'Algorithms for Data Science', sem: 4, credits: 4, note: 'Data Engineering specialisation' }, credit: '2 of 4 credits (50%)',
    modules: [
      ['Foundations of AI & Data Science', 'Data science lifecycle, AI vs ML vs DL, industry use cases', 2, 1, ['The Data Science Lifecycle', 'AI vs Machine Learning vs Deep Learning', 'Data Science Roles and Industry Applications', 'Types of Data and Data Sources', 'Introduction to Data-Driven Decision Making', 'Ethical Considerations in AI']],
      ['Statistical & Mathematical Foundations', 'Probability, descriptive statistics, core maths for ML', 3, 0, ['Descriptive Statistics for Data Science', 'Probability Fundamentals', 'Introduction to Linear Algebra for ML', 'Correlation and Hypothesis Testing Basics', 'Data Distributions and Sampling', 'Statistical Thinking for Model Building']],
      ['Core Algorithms for Data Science', 'Regression, classification, clustering, decision trees', 4, 3, ['Linear and Logistic Regression', 'Classification Algorithms (Decision Trees, k-NN)', 'Clustering Techniques (k-Means, Hierarchical)', 'Model Evaluation Metrics', 'Overfitting, Underfitting, and Regularization', 'Introduction to Ensemble Methods'], true],
      ['Applied AI Techniques', 'Conceptual intro to neural networks, NLP and computer vision', 0, 2, ['Introduction to Neural Networks', 'Basics of Natural Language Processing (NLP)', 'Introduction to Computer Vision', 'AI in Business Applications', 'Overview of Generative AI', 'Tools and Platforms for AI/ML Development']]
    ],
    project: 'Apply one core algorithm to a real or semi-real dataset: explore, build, evaluate and present your findings.'
  },
  'data-security-and-governance': {
    slug: 'data-security-and-governance', n: 3,
    title: 'Certificate in Data Security & Governance',
    short: 'Data Security & Governance', topic: 'Technology',
    seoTitle: 'Free Online Certificate in Data Security & Governance | ISBAT',
    meta: 'Learn database security, data governance and privacy online for free. Take a 1-hour exam for a professional certificate and 2 planned credits towards the MSc in Information Technology.',
    intro: 'Learn how organisations protect data and govern it: security fundamentals, database security techniques, governance and compliance, and privacy, risk and ethics. Finish by designing a security and governance policy or audit plan.',
    who: ['IT, database and systems staff', 'Compliance, risk and audit professionals', 'Anyone considering the MSc in Information Technology'],
    degree: 'msc-it', degreeName: 'MSc in Information Technology',
    unit: { code: 'MSDE2134 / MSSE2134', name: 'Database Security and Privacy', sem: 3, credits: 4 }, credit: '2 of 4 credits (50%)',
    modules: [
      ['Foundations of Data Security', 'CIA triad, threat landscape, security fundamentals', 2, 1, ['The CIA Triad: Confidentiality, Integrity, Availability', 'Common Threats and Attack Vectors', 'Security Fundamentals for Databases', 'Authentication and Authorization Concepts', 'Introduction to Cryptography', 'Security Frameworks and Standards Overview']],
      ['Database Security Techniques', 'Access control, encryption, auditing', 3, 2, ['Access Control Models (RBAC, ABAC)', 'Data Encryption at Rest and in Transit', 'Database Auditing and Logging', 'SQL Injection and Common Vulnerabilities', 'Backup, Recovery, and Business Continuity', 'Securing Cloud-Based Databases'], true],
      ['Data Governance & Compliance', 'Data protection regulations, governance frameworks', 2, 2, ['Principles of Data Governance', 'Data Protection Regulations (GDPR and Equivalents)', 'Data Classification and Ownership', 'Data Lifecycle Management', 'Governance Frameworks and Policies', 'Roles: Data Stewards and Data Custodians']],
      ['Risk, Privacy & Ethics in Data Management', 'Privacy-by-design, ethical data use, risk assessment', 2, 1, ['Privacy-by-Design Principles', 'Data Anonymization and Pseudonymization', 'Risk Assessment Methodologies', 'Incident Response and Breach Management', 'Ethical Use of Data and AI Systems', 'Building a Data Ethics Culture']]
    ],
    project: 'Design a data security and governance policy or audit plan for an organisation’s database environment.'
  },
  'it-entrepreneurship': {
    slug: 'it-entrepreneurship', n: 4,
    title: 'Certificate in Information Technology Entrepreneurship',
    short: 'IT Entrepreneurship', topic: 'Business',
    seoTitle: 'Free Online Certificate in IT Entrepreneurship | ISBAT',
    meta: 'Learn to validate, fund and launch a tech venture online for free. Take a 1-hour exam for a professional certificate and 2 planned credits towards the MBA.',
    intro: 'Learn how tech ventures are built: finding a problem worth solving, validating an idea, funding and scaling, and the legal and operational basics. Finish with a business plan and pitch deck for an original venture.',
    who: ['Aspiring founders and early-stage startup teams', 'Professionals who want to launch a product or side venture', 'Anyone considering an MBA'],
    degree: 'mba', degreeName: 'MBA (Information Technology & ITES)',
    unit: { code: 'MBIS2134', name: 'Technology Entrepreneurship', sem: 3, credits: 4, note: 'IT & ITES specialisation' }, credit: '2 of 4 credits (50%)',
    modules: [
      ['Foundations of Tech Entrepreneurship', 'Startup fundamentals, tech venture landscape', 2, 1, ['The Tech Startup Landscape', 'Entrepreneurial Mindset and Traits', 'Types of Tech Ventures (SaaS, Marketplace, Platform)', 'Innovation and Disruption in Technology', 'Startup Ecosystem Stakeholders', 'Case Studies of Successful Tech Startups']],
      ['Building & Validating a Tech Business Idea', 'Lean startup method, MVP design, market validation', 3, 2, ['Identifying Problems Worth Solving', 'The Lean Startup Methodology', 'Minimum Viable Product (MVP) Design', 'Customer Discovery and Market Validation', 'Business Model Canvas for Tech Ventures', 'Product-Market Fit Assessment'], true],
      ['Funding & Scaling Tech Ventures', 'Bootstrapping, venture capital, growth strategy', 2, 2, ['Bootstrapping vs External Funding', 'Venture Capital and Angel Investment Basics', 'Pitch Decks and Investor Communication', 'Startup Valuation Fundamentals', 'Growth Strategies and Scaling Challenges', 'Exit Strategies: Acquisition and IPO']],
      ['Legal, IP & Operational Essentials for Startups', 'Incorporation, intellectual property, basic compliance', 2, 1, ['Business Incorporation Structures', 'Intellectual Property Basics (Patents, Trademarks)', 'Founder Agreements and Equity Splits', 'Basic Regulatory and Tax Compliance', 'Building and Managing a Founding Team', 'Common Legal Pitfalls for Startups']]
    ],
    project: 'Build a tech startup business plan and pitch deck for an original venture concept.'
  },
  'international-hospitality-operations': {
    slug: 'international-hospitality-operations', n: 5,
    title: 'Certificate in International Hospitality Operations',
    short: 'International Hospitality Operations', topic: 'Hospitality',
    seoTitle: 'Free Online Certificate in International Hospitality Operations | ISBAT',
    meta: 'Learn front office, guest service and hotel revenue basics online for free. Take a 1-hour exam for a professional certificate and a planned full exemption from one unit of the Bachelor of Hotel Management.',
    intro: 'Learn how hotels run: the guest cycle and departments, front office and guest services, international service standards and cross-cultural service, and revenue management and hotel technology. Finish by designing a front-office SOP or guest-service improvement plan.',
    who: ['Hotel, restaurant and tourism staff', 'People starting a career in hospitality', 'Anyone considering the Bachelor of Hotel Management'],
    degree: 'bhm', degreeName: 'Bachelor of Hotel Management',
    unit: { code: 'BHM216', name: 'Front Office Operations-II', sem: 3, credits: 2 }, credit: '2 of 2 credits (100%, full unit exemption)',
    modules: [
      ['Foundations of Hospitality Operations', 'Industry overview, guest cycle, hotel departments', 2, 1, ['Overview of the Global Hospitality Industry', 'Classification of Hotels and Accommodation Types', 'Organizational Structure of a Hotel', 'The Guest Cycle: Pre-arrival to Departure', 'Key Departments and Their Interdependencies', 'Career Pathways in International Hospitality']],
      ['Front Office Operations & Guest Services', 'Reservations, check-in and check-out, property management systems', 3, 2, ['Role and Functions of the Front Office', 'Reservation Systems and Channels', 'Check-In Procedures and Registration', 'Check-Out, Billing, and Settlement', 'Property Management Systems (PMS) Overview', 'Handling Guest Requests and Complaints'], true],
      ['International Hospitality Standards & Cross-Cultural Service', 'Global service standards, cross-cultural guest handling', 2, 2, ['Global Service Quality Standards and Benchmarks', 'Cross-Cultural Communication in Guest Service', 'Managing International and VIP Guests', 'Hospitality Etiquette Across Cultures', 'Accessibility and Inclusive Guest Service', 'Handling Multilingual Guest Interactions']],
      ['Revenue Management & Hospitality Technology', 'Rate strategy, occupancy management, hotel tech tools', 2, 1, ['Fundamentals of Hotel Revenue Management', 'Rate Strategy and Dynamic Pricing', 'Occupancy and Demand Forecasting', 'Distribution Channels and Online Travel Agencies (OTAs)', 'Hotel Technology Stack: PMS, CRS, and CRM', 'Emerging Trends: AI and Automation in Hospitality']]
    ],
    project: 'Design a front-office SOP or a guest-service improvement plan for a hotel property.'
  }
};

window.CERT_FAQ = [
  ['Is the learning really free?', 'Yes. The recorded videos, e-book reading and mini project are free once you register. You only pay if you want to take the exam and receive the certificate.'],
  ['What does the certificate cost?', 'USD 50 per certificate, which covers the 1-hour online exam and the certificate. Retake fees and anything else included: TBC.'],
  ['How is the exam taken?', 'It is a 1-hour computer-based exam covering all four modules, taken online and not proctored. Pass mark, number of attempts and when results arrive: TBC.'],
  ['What kind of certificate is it?', 'A professional certificate from ISBAT Digital University that carries CPE (continuing professional education) credits. The number of CPE credits: TBC. A digital badge and online verification are planned.'],
  ['Can the credits count towards a degree?', 'That is the plan. Each certificate is mapped to one unit of an ISBAT degree, and the credit is applied by ISBAT when you enrol. Credit transfer is subject to regulator approval and ISBAT’s credit-transfer policy, so it is not yet guaranteed. See the credit transfer page for the mapping.'],
  ['Who can take a certificate?', 'Anyone. Learning is open to all and there are no entry requirements set at the moment. Entry rules for the degree itself apply only if you later enrol.'],
  ['How long do I have to study?', 'Study at your own pace. The programme is 30 hours of learning in total. Access period: TBC.'],
  ['What do I need to study online?', 'A laptop or phone and an internet connection. A computer works best for the mini project and the exam.']
];
