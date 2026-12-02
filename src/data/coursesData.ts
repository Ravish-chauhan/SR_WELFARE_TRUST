export interface Course {
    id: string;
    title: string;
    shortTitle: string;
    category: "IT & Digital Skills" | "Vocational & Fashion" | "Beauty & Wellness" | "Commerce & Finance" | "Technical & Mechanical" | "Healthcare & Paramedical";
    categorySlug: "it-digital" | "vocational" | "beauty" | "commerce" | "technical" | "paramedical";
    badge: string;
    badgeColor: string;
    image: string;
    duration: string;
    mode: string;
    level: string;
    eligibility: string;
    certification: string;
    summary: string;
    description: string;
    highlights: string[];
    specializations?: string[];
    skillsLearned: string[];
    careerOpportunities: string[];
}

export const PARAMEDICAL_FIELDS = [
    "DMLT (Medical Lab Technology & Pathology)",
    "GDA (General Duty Assistant & Nursing Care)",
    "OT & ICU Technician (Operation Theatre)",
    "X-Ray, ECG & Diagnostic Imaging Assistant",
    "Pharmacy & Medical Dispensing Assistant",
    "Emergency Trauma & First-Aid Care",
    "Not Sure Yet (Need Counseling)",
] as const;

export const COURSES: Course[] = [
    {
        id: "silayi-course",
        title: "Silayi Course (Stitching & Sewing Foundation)",
        shortTitle: "Silayi Course",
        category: "Vocational & Fashion",
        categorySlug: "vocational",
        badge: "Specialized for Women",
        badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
        image: "/images/courses/silayi.jpg",
        duration: "3 Months (Daily 2 Hours)",
        mode: "Offline Practical Studio",
        level: "Beginner Friendly",
        eligibility: "Open to All (No Prior Experience Required)",
        certification: "SR Welfare Trust Certified Sewing Specialist",
        summary: "Comprehensive hands-on training in fabric cutting, manual & electric machine stitching, daily ethnic wear, and self-employment empowerment.",
        description: "Our flagship Silayi Course is designed to empower women and youth with self-reliant, income-generating tailoring skills. Starting from needle handling and machine threading to cutting and crafting stylish salwar suits, kurtis, blouses, and dresses, students gain complete confidence to stitch for their families or start a boutique at home.",
        highlights: [
            "Introduction to manual, treadle & modern electric sewing machines",
            "Fabric identification, accurate body measurements & drafting",
            "Simple & designer blouse cutting and stitching with lining",
            "Salwar kameez, frock, simple pants & straight kurti stitching",
            "Buttonhole, zip attachment, piping, hemming & finishing hacks",
            "Guidance on setting up Self-Help Groups (SHG) & home sewing units"
        ],
        skillsLearned: ["Machine Maintenance", "Garment Cutting", "Ethnic Wear Stitching", "Finishing & Alterations", "Cost Estimation"],
        careerOpportunities: ["Home-Based Tailoring Business", "Boutique Assistant / Owner", "Garment Manufacturing Operator", "Tailoring Instructor"]
    },
    {
        id: "tailoring-course",
        title: "Professional Tailoring & Pattern Making Course",
        shortTitle: "Tailoring Course",
        category: "Vocational & Fashion",
        categorySlug: "vocational",
        badge: "Advanced Masterclass",
        badgeColor: "bg-rose-500/10 text-rose-600 border-rose-500/20",
        image: "/images/courses/tailoring.jpg",
        duration: "6 Months (Intensive Diploma)",
        mode: "Design Studio & Master Workshop",
        level: "Intermediate to Professional",
        eligibility: "8th / 10th Pass or Basic Sewing Knowledge",
        certification: "Professional Tailoring & Apparel Design Diploma",
        summary: "Master cutting, advanced pattern drafting, wedding lehengas, western gowns, men's & women's couture tailoring, and boutique management.",
        description: "Elevate your craft to a commercial level with our Master Tailoring Course. Geared towards aspiring fashion entrepreneurs and professional master tailors, this course delves into advanced garment drafting, heavy bridal lehengas, western wear tailoring, industrial high-speed power machines, fabric grading, and custom client fitting.",
        highlights: [
            "Commercial pattern drafting using French curves & grading scales",
            "High-end bridal blouses (Princess cut, padded, backless & designer necks)",
            "Heavy bridal lehengas, can-can skirts, anarkalis & evening gowns",
            "Industrial overlock & interlock power machine handling",
            "Men's classic shirts, formal trousers & kurta pajama tailoring",
            "Fabric sourcing, boutique costing, pricing & client handling secrets"
        ],
        skillsLearned: ["Commercial Pattern Making", "Bridal Couture", "Industrial Machine Work", "Fabric Grading", "Boutique Operations"],
        careerOpportunities: ["Master Tailor / Cutter", "Fashion Boutique Entrepreneur", "Sample Tailor in Export Houses", "Costume Tailor for Events"]
    },
    {
        id: "paramedical-healthcare-course",
        title: "Paramedical Sciences & Healthcare Technician Course",
        shortTitle: "Paramedical Course",
        category: "Healthcare & Paramedical",
        categorySlug: "paramedical",
        badge: "Healthcare Career",
        badgeColor: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
        image: "/images/courses/paramedical.jpg",
        duration: "6 - 12 Months (Clinical & Lab Training)",
        mode: "Medical Diagnostics Lab & Practical Ward",
        level: "Job-Oriented Healthcare Program",
        eligibility: "10th / 12th Pass (Science / PCB Preferred, Open to All)",
        certification: "SR Welfare Trust Certified Paramedical & Allied Health Technician",
        summary: "Hands-on allied healthcare training covering DMLT pathology lab diagnostics, patient care & nursing aid (GDA), ECG & vitals monitoring, OT assistance, and emergency first-aid.",
        description: "With hospitals, pathology labs, and diagnostic clinics expanding rapidly across India, skilled paramedical technicians are in constant demand. This career-focused program trains students in clinical fundamentals, blood sample collection, lab diagnostics, bedside patient care, operation theatre support, and emergency first-aid through practical lab demonstrations and guided clinical exposure.",
        highlights: [
            "Human anatomy, physiology, medical terminology & hospital infection control",
            "DMLT & Pathology Lab: Phlebotomy (blood collection), CBC, microscopy & sample handling",
            "Patient Care & Nursing Aid (GDA): Checking BP, pulse, SpO2, temperature & bedside support",
            "Operation Theatre (OT) Basics: Instrument sterilization, autoclaving & pre/post-op assistance",
            "Diagnostic Tools: ECG lead placement, glucometer, nebulizer & vital signs monitoring",
            "Emergency Trauma & First-Aid: CPR basics, wound dressing & biomedical waste safety"
        ],
        specializations: [
            "DMLT (Medical Lab Technology)",
            "General Duty Assistant (Nursing & Patient Care)",
            "Operation Theatre (OT) Technician",
            "X-Ray & ECG Diagnostic Assistant",
            "Pharmacy & Dispensing Assistant",
            "Emergency & First-Aid Care"
        ],
        skillsLearned: [
            "Phlebotomy & Lab Diagnostics",
            "Patient Vitals & Bedside Care",
            "Sterilization & Infection Control",
            "ECG & Medical Equipment Handling",
            "Emergency First-Aid & CPR"
        ],
        careerOpportunities: [
            "Pathology Lab Technician",
            "Hospital Patient Care / GDA Assistant",
            "Operation Theatre (OT) Assistant",
            "Diagnostic Clinic & ECG Technician",
            "Pharmacy & Medical Store Assistant",
            "Community Health Support Worker"
        ]
    },
    {
        id: "basic-computing-course",
        title: "Basic Computing & Digital Literacy Course",
        shortTitle: "Basic Computing",
        category: "IT & Digital Skills",
        categorySlug: "it-digital",
        badge: "Foundational Skill",
        badgeColor: "bg-blue-500/10 text-blue-600 border-blue-500/20",
        image: "/images/courses/computing.jpg",
        duration: "3 Months (Flexible Timings)",
        mode: "Air-Conditioned Computer Lab (1:1 PC)",
        level: "Beginner to Intermediate",
        eligibility: "8th Pass / Students / Job Seekers / Adults",
        certification: "SR Welfare Trust Certified Computer Literate",
        summary: "Essential computer fundamentals, touch typing, MS Office (Word, Excel, PPT), email etiquette, online banking, and cyber safety.",
        description: "Computer literacy is the gateway to modern employment. This foundational course is crafted for students, homemakers, and job seekers who want to become computer proficient from scratch. You will learn everything from turning on a PC and touch typing to drafting formal office documents, building financial spreadsheets, and navigating government digital portals.",
        highlights: [
            "Hardware basics, Windows 11 navigation, file organizing & shortcuts",
            "Bilingual touch typing practice in Hindi and English (Speed & Accuracy)",
            "Microsoft Word: Letters, resumes, official circulars & document formatting",
            "Microsoft Excel: Data entry, formulas (SUM, AVERAGE, IF), tables & charts",
            "Microsoft PowerPoint: Professional slide presentations and animations",
            "Internet surfing, Gmail communication, online banking & cyber hygiene"
        ],
        skillsLearned: ["MS Office Suite", "English/Hindi Typing", "Internet & Email", "Digital Payments", "Data Management"],
        careerOpportunities: ["Computer Operator", "Data Entry Specialist", "Office Administrator", "Customer Support Staff", "Receptionist"]
    },
    {
        id: "graphic-designing",
        title: "Professional Graphic Designing & Creative Visuals",
        shortTitle: "Graphic Designing",
        category: "IT & Digital Skills",
        categorySlug: "it-digital",
        badge: "Creative Career",
        badgeColor: "bg-violet-500/10 text-violet-600 border-violet-500/20",
        image: "/images/courses/graphic-design.jpg",
        duration: "4 Months (Practical Projects)",
        mode: "Multimedia Design Lab",
        level: "Beginner to Pro Level",
        eligibility: "10th / 12th Pass (Creative Interest)",
        certification: "Industry Standard Graphic Design Certificate",
        summary: "Master Adobe Photoshop, Illustrator & Canva Pro. Create high-converting social media creatives, brand logos, banners, and digital portfolios.",
        description: "Every business today relies on eye-catching visual storytelling. Our Graphic Designing course equips you with the creative and technical mastery to produce commercial-grade digital artwork, branding identities, advertising posters, and social media reels covers. Learn directly by designing real-world live projects for brands.",
        highlights: [
            "Adobe Photoshop: Image manipulation, background cleanup & retouching",
            "Adobe Illustrator: Vector graphics, icons, badges & brand logo creation",
            "Canva Pro: Quick social media graphics, YouTube thumbnails & story templates",
            "Principles of typography, color psychology, composition & grid layouts",
            "Print media basics: Visiting cards, brochures, flyers, banners & standees",
            "Freelance portfolio creation on Behance, Instagram & Upwork"
        ],
        skillsLearned: ["Photoshop Mastery", "Illustrator Vectors", "Brand Identity Design", "Social Media Graphics", "Freelancing Skills"],
        careerOpportunities: ["Graphic Designer", "Social Media Content Designer", "Branding Specialist", "Freelance Illustrator", "Creative Agency Artist"]
    },
    {
        id: "digital-marketing",
        title: "Digital Marketing & Social Media Growth Course",
        shortTitle: "Digital Marketing",
        category: "IT & Digital Skills",
        categorySlug: "it-digital",
        badge: "High Demand",
        badgeColor: "bg-cyan-500/10 text-cyan-600 border-cyan-500/20",
        image: "/images/courses/digital-marketing.jpg",
        duration: "4 Months (Live Campaigns)",
        mode: "Interactive Digital Media Lab",
        level: "Beginner to Advanced",
        eligibility: "12th Pass / Graduates / Business Owners",
        certification: "Certified Digital Marketing Specialist",
        summary: "Search Engine Optimization (SEO), Meta & Instagram Ads, Google Ads (PPC), Content Creation, Email Funnels, and Freelance Consulting.",
        description: "Learn how modern businesses reach millions of customers online. This dynamic course covers the entire digital marketing ecosystem: from optimizing websites to rank #1 on Google to running profitable paid advertising campaigns on Instagram, Facebook, and Google Search. Includes live ad budget simulations and client case studies.",
        highlights: [
            "Search Engine Optimization (SEO): Keyword research, On-Page & Off-Page SEO",
            "Meta Ads Mastery: Running high-converting Facebook & Instagram sponsored ads",
            "Google Ads & PPC: Search ads, video ads on YouTube & display campaigns",
            "Social Media Marketing (SMM): Viral reels, audience engagement & content calendars",
            "Email marketing, WhatsApp marketing automation & lead generation funnels",
            "Live project execution, client pitching & freelancing on Fiverr / Upwork"
        ],
        skillsLearned: ["Meta & Google Advertising", "SEO Optimization", "Content Strategy", "Performance Analytics", "Lead Generation"],
        careerOpportunities: ["Digital Marketing Executive", "Social Media Manager", "SEO Specialist", "PPC Campaign Manager", "Freelance Growth Consultant"]
    },
    {
        id: "tally-gst-accounting",
        title: "Tally Prime with GST & Computerized Accounting",
        shortTitle: "Tally GST Accounting",
        category: "Commerce & Finance",
        categorySlug: "commerce",
        badge: "Job Oriented",
        badgeColor: "bg-amber-500/10 text-amber-600 border-amber-500/20",
        image: "/images/courses/tally-gst.jpg",
        duration: "3 Months (Daily Practical Sessions)",
        mode: "Financial Accounting Lab",
        level: "Job-Oriented Practical",
        eligibility: "10th / 12th Pass (Commerce, Arts or Science)",
        certification: "Certified Professional GST Accountant",
        summary: "Complete hands-on training in Tally Prime, double-entry bookkeeping, GST invoice generation, E-way billing, payroll, and balance sheet finalization.",
        description: "Accounting is the backbone of every enterprise, shop, and corporation. This specialized course trains you on the latest Tally Prime software with real Indian taxation workflows. You will practice real company ledger accounts, purchase and sales vouchers, GST calculation (CGST, SGST, IGST), input tax credits (ITC), and preparing audit-ready financial statements.",
        highlights: [
            "Accounting fundamentals, Golden Rules of accounting & journal entries",
            "Tally Prime company setup, chart of accounts & ledger grouping",
            "Voucher entries: Sales, Purchase, Receipt, Payment, Contra & Journal",
            "GST implementation: Tax invoices, HSN/SAC codes, reverse charge & ITC",
            "Bank Reconciliation Statement (BRS), inventory tracking & godown management",
            "Generating Profit & Loss statements, Balance Sheet, GST returns (GSTR-1, 3B)"
        ],
        skillsLearned: ["Tally Prime", "GST Invoicing & Filing", "Bank Reconciliation", "Inventory & Payroll", "Financial Reporting"],
        careerOpportunities: ["Junior Accountant", "Tally Operator", "Billing & Invoicing Executive", "GST Compliance Assistant", "Accounts Clerk"]
    },
    {
        id: "mobile-repairing",
        title: "Smartphone & Mobile Hardware / Software Repairing",
        shortTitle: "Mobile Repairing",
        category: "Technical & Mechanical",
        categorySlug: "technical",
        badge: "Technical Skill",
        badgeColor: "bg-teal-500/10 text-teal-600 border-teal-500/20",
        image: "/images/courses/mobile-repair.jpg",
        duration: "3 Months (100% Practical Training)",
        mode: "Advanced Hardware Lab with Testing Tools",
        level: "Practical Diagnostics",
        eligibility: "8th / 10th Pass (Technical Aptitude)",
        certification: "Certified Mobile Technician Diploma",
        summary: "Smartphone teardown, SMD soldering, chip-level troubleshooting, folder & touch display replacement, and software flashing/unlocking.",
        description: "With over a billion active smartphones in India, mobile phone repair technicians are in continuous demand in every neighborhood. This hands-on course teaches smartphone diagnostics from circuit level to software. Learn with professional SMD hot air rework stations, micro-soldering irons, multimeters, and software diagnostic tools.",
        highlights: [
            "Detailed smartphone anatomy: Display, battery, CPU, charging IC & logic board",
            "Safe phone disassembly & assembly across Android & iOS devices",
            "SMD hot air soldering, jumper wires, charging port & mic replacement",
            "Display combo separation, OCA lamination & touch screen replacement",
            "Digital multimeter tracing, short circuit detection & power line testing",
            "Software flashing, FRP bypass, pattern lock unlocking & OS re-installation"
        ],
        skillsLearned: ["Chip-Level Soldering", "Circuit Tracing", "Display Replacement", "Software Flashing", "Workshop Management"],
        careerOpportunities: ["Mobile Service Technician", "Authorised Service Center Engineer", "Mobile Shop & Repair Center Owner", "Hardware Specialist"]
    },
    {
        id: "mehendi-design",
        title: "Professional Bridal & Creative Mehendi Art Course",
        shortTitle: "Mehendi Design",
        category: "Beauty & Wellness",
        categorySlug: "beauty",
        badge: "Artistic Mastery",
        badgeColor: "bg-pink-500/10 text-pink-600 border-pink-500/20",
        image: "/images/courses/mehendi.jpg",
        duration: "45 Days (Fast-Track Masterclass)",
        mode: "Creative Studio Workshop",
        level: "Beginner to Professional Bridal Artist",
        eligibility: "Open to All (Passion for Fine Art)",
        certification: "SR Welfare Trust Certified Henna Artist",
        summary: "Master organic henna cone making, fine stroke precision, Arabic, Rajasthani, Indo-Western patterns, and bridal figure portrait compositions.",
        description: "Mehendi is a celebrated art form with tremendous commercial earnings during wedding and festive seasons. This intensive course guides you step-by-step from holding a henna cone properly to drawing intricate bridal figures like dulha-dulhan portraits, peacock motifs, jhumkas, and modern minimalist Arabic mandalas. Includes secret recipes for rich, dark stains.",
        highlights: [
            "Organic herbal henna preparation, straining, essential oils & dark stain secrets",
            "Cone rolling techniques, smooth flow control & needle-fine line drawing",
            "Basic building blocks: Checks, paisleys, floral motifs, jaali & leaf patterns",
            "Arabic, Gulf, Indo-Arabic, Mandala, and Moroccan design styles",
            "Grand Bridal full-hand and leg compositions, bridal figures & symmetry",
            "Event booking management, pricing packages & bridal portfolio photoshoot"
        ],
        skillsLearned: ["Cone Crafting", "Bridal Figure Art", "Arabic & Traditional Patterns", "Speed & Symmetry", "Bridal Booking Marketing"],
        careerOpportunities: ["Professional Bridal Mehendi Artist", "Freelance Wedding Specialist", "Beauty Salon Henna Expert", "Mehendi Workshop Trainer"]
    },
    {
        id: "makeup-course",
        title: "Professional Bridal & HD Makeup Artistry Course",
        shortTitle: "Makeup Course",
        category: "Beauty & Wellness",
        categorySlug: "beauty",
        badge: "Professional MUA",
        badgeColor: "bg-fuchsia-500/10 text-fuchsia-600 border-fuchsia-500/20",
        image: "/images/courses/makeup.jpg",
        duration: "3 Months (Comprehensive Training)",
        mode: "Equipped Vanity Studio with Ring Lights",
        level: "Foundation to Professional Bridal MUA",
        eligibility: "Open to All Enthusiasts",
        certification: "Professional Makeup Artist (MUA) Diploma",
        summary: "Complete training in skin prep, HD bridal makeup, color correction, contouring, cut-crease eye art, hairstyle foundation, and vanity management.",
        description: "Step into the glamorous world of beauty and makeup artistry. This comprehensive course prepares you to work as a certified makeup artist for brides, fashion shoots, television, and private clients. You will practice on live models in professional mirror vanities using premium brand cosmetics, perfecting complex techniques from color correction to flawless HD airbrush finishes.",
        highlights: [
            "Skin analysis, sanitation, skincare prep, primer selection & undertones",
            "Flawless base: Color correction, foundation matching, baking & contouring",
            "Eye artistry: Classic smokey eyes, cut-crease, glitter application & falsies",
            "Traditional North Indian bridal, reception, party & nude matte makeup looks",
            "Basic hairstyling: Messy buns, bridal braids, curls, puff & dupatta draping",
            "Building your professional vanity kit on a budget & Instagram client marketing"
        ],
        skillsLearned: ["HD Bridal Makeup", "Color Correction & Contouring", "Advanced Eye Art", "Hairstyling Basics", "Studio Client Handling"],
        careerOpportunities: ["Professional Makeup Artist (MUA)", "Bridal Studio Owner", "Beauty Salon Stylist", "Freelance Celebrity MUA", "Beauty Educator"]
    },
    {
        id: "automobile-certification-course",
        title: "Automobile Mechanical & Diagnostics Certification Course",
        shortTitle: "Automobile Certification",
        category: "Technical & Mechanical",
        categorySlug: "technical",
        badge: "Certified Engineering",
        badgeColor: "bg-orange-500/10 text-orange-600 border-orange-500/20",
        image: "/images/courses/automobile.jpg",
        duration: "6 Months (Intensive Technical Program)",
        mode: "Automotive Workshop & Practical Garage",
        level: "Hands-on Practical Mechanics",
        eligibility: "10th Pass / ITI Candidates / Automobile Enthusiasts",
        certification: "Automotive Technician Certification & Practical Support",
        summary: "Hands-on training in 2-wheeler and 4-wheeler IC engines, transmissions, suspension, brake systems, electricals, OBD-II scanner diagnostics, and EV basics.",
        description: "India's automotive sector is booming with rapid innovation in two-wheelers, passenger cars, and electric vehicles (EV). This technical certification program offers real garage training on dismantled engines, chassis, steering, and transmission systems. Master modern computerized OBD-II fault scanner troubleshooting and get ready for jobs in authorized car dealerships or independent garage ownership.",
        highlights: [
            "2-Stroke & 4-Stroke petrol and diesel internal combustion engine overhaul",
            "Clutch, manual & automatic gearbox, differential & driveshaft servicing",
            "Hydraulic disc & drum brakes, ABS system diagnostics & suspension repairs",
            "Automotive electrical wiring, starter motors, alternators, sensors & ECU",
            "OBD-II computer scanner connection, reading error codes (DTC) & clearing faults",
            "Introduction to Electric Vehicles (EV): Battery packs, BMS & BLDC electric motors"
        ],
        skillsLearned: ["Engine Overhauling", "Brake & Suspension Systems", "OBD-II Scanning", "Auto Electricals", "EV Basics & Safety"],
        careerOpportunities: ["Automobile Service Technician", "Car Dealership Mechanic (Maruti, Hyundai, Tata)", "Garage & Workshop Entrepreneur", "EV Technician"]
    }
];

const CATEGORY_DEFS = [
    { id: "all", label: "All Courses" },
    { id: "paramedical", label: "Healthcare & Paramedical" },
    { id: "it-digital", label: "IT & Digital Skills" },
    { id: "vocational", label: "Vocational & Fashion" },
    { id: "beauty", label: "Beauty & Wellness" },
    { id: "commerce", label: "Commerce & Finance" },
    { id: "technical", label: "Technical & Mechanical" },
] as const;

export const COURSE_CATEGORIES = CATEGORY_DEFS.map((cat) => ({
    ...cat,
    count:
        cat.id === "all"
            ? COURSES.length
            : COURSES.filter((course) => course.categorySlug === cat.id).length,
}));
