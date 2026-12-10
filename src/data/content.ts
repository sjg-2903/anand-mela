/**
 * Editorial content used across the site. Edit copy here, not in page components.
 * The supplied Anandmela narrative (aboutNarrative) must be preserved in meaning and tone.
 */

/** Supplied event narrative. Preserve wording. Do not add statistics to it. */
export const aboutNarrative = [
  {
    id: "joy",
    heading: "WHERE JOY FINDS ITS WAY",
    paragraphs: [
      "Once a year, our campus trades lecture halls and deadlines for laughter, colour and wide-eyed wonder. This is Anandmela, the Social Service Forum's flagship initiative and one of the university's most cherished celebrations, welcoming more than 1,000 children from various NGOs.",
    ],
  },
  {
    id: "explore",
    heading: "A DAY TO EXPLORE",
    paragraphs: [
      "Every corner holds something new: a game to win, a craft to create, a stage to shine on, a treat to savour. Amid the excitement, children discover hidden talents, pick up skills for life and find the confidence to say, 'I can do this.'",
    ],
  },
  {
    id: "heart",
    heading: "THE HEART OF IT ALL",
    paragraphs: [
      "Anandmela is built on a simple belief: every child deserves to feel seen, celebrated and free to dream. As little hands create and new friendships bloom, our volunteers often find that they receive as much as they give. The stalls may come down by evening, but we hope the warmth travels home with every child and stays with all of us.",
    ],
  },
];

/** Homepage and experience highlights. `icon` maps to a key in components/Icon.tsx. */
export const highlights = [
  {
    id: "games",
    icon: "games",
    title: "Traditional Indian Games",
    text: "Familiar favourites from childhood streets, set up as friendly contests where every child gets a turn.",
  },
  {
    id: "food",
    icon: "food",
    title: "Food & Refreshments",
    text: "Traditional snacks and refreshments served from food stalls, prepared with care for families and children.",
  },
  {
    id: "workshops",
    icon: "workshops",
    title: "Creative Workshops",
    text: "Hands-on craft corners where little hands make, paint and take home something of their own.",
  },
  {
    id: "performances",
    icon: "performances",
    title: "Cultural Performances",
    text: "Music, dance and folk expression on a shared stage, featuring students and children.",
  },
  {
    id: "interactive",
    icon: "interactive",
    title: "Interactive Experiences",
    text: "Sensory and playful zones that invite curiosity, teamwork and a little friendly competition.",
  },
  {
    id: "community",
    icon: "community",
    title: "Community Engagement",
    text: "NGOs, neighbourhood groups, alumni and families meeting on common ground for one joyful day.",
  },
  {
    id: "student",
    icon: "student",
    title: "Student-led Initiatives",
    text: "Planned, run and cared for by Ahmedabad University students through the Social Service Forum.",
  },
];

/** Experience page zones. */
export const experienceZones = [
  {
    id: "zone-games",
    icon: "games",
    eyebrow: "Zone one",
    title: "The Games Lane",
    text: "Traditional games from across India, set up as an open lane where children move from one challenge to the next. Winners are celebrated, and so is every good try.",
    imageAlt: "Placeholder: children at a traditional games station",
  },
  {
    id: "zone-food",
    icon: "food",
    eyebrow: "Zone two",
    title: "The Food Bazaar",
    text: "A row of food and refreshment stalls with traditional snacks, cool drinks and sweet treats, run by student volunteers and community partners.",
    imageAlt: "Placeholder: food stalls at a mela",
  },
  {
    id: "zone-workshops",
    icon: "workshops",
    eyebrow: "Zone three",
    title: "The Craft Corner",
    text: "Creative workshops where children paint, make and assemble their own keepsakes, guided by volunteers who sit beside them every step of the way.",
    imageAlt: "Placeholder: children at a creative workshop",
  },
  {
    id: "zone-stage",
    icon: "performances",
    eyebrow: "Zone four",
    title: "The Stage",
    text: "Music, dance and folk performances by students, children and cultural groups. A stage where confidence is built one song at a time.",
    imageAlt: "Placeholder: cultural performance on stage",
  },
  {
    id: "zone-community",
    icon: "community",
    eyebrow: "Zone five",
    title: "The Community Wall",
    text: "Interactive displays, NGO and community stalls, and a space to share stories. The day ends with new friendships and warm goodbyes.",
    imageAlt: "Placeholder: community interaction at the event",
  },
];

/** About SSF. Marked as draft copy until SSF confirms the official wording. */
export const ssfContent = {
  draftNote:
    "Draft copy — SSF to confirm the official wording of this page before publication. No awards, recognitions or institutional claims are made here.",
  intro:
    "The Social Service Forum (SSF) at Ahmedabad University is the student body that brings purpose to service. Its flagship initiative, Anandmela, is one of the university's most cherished celebrations, created to bring children, students, NGOs and the wider community together.",
  vision:
    "A campus where service is part of learning, where students grow by working alongside communities, and where every child is seen, celebrated and free to dream.",
  mission: [
    "Create joyful, dignified experiences for children from partner NGOs.",
    "Enable students to lead social initiatives with care and accountability.",
    "Build collaborations between NGOs, university clubs, alumni and businesses.",
    "Invite volunteers to serve their communities in a hands-on way.",
  ],
  values: [
    { title: "Compassion", text: "We begin with empathy for the people we serve." },
    { title: "Inclusion", text: "Everyone who walks through the gates belongs." },
    { title: "Student leadership", text: "Students plan, lead and learn by doing." },
    { title: "Community", text: "Partnership with NGOs, clubs and neighbours is central." },
    { title: "Joy", text: "We believe celebration is a form of care." },
  ],
  studentLed:
    "Anandmela and SSF's other initiatives are shaped by students who design activities, coordinate teams, manage stalls and run the stage.",
  communityEngagement:
    "Families, neighbourhood groups, clubs and alumni take part in the day, turning a campus event into a shared community celebration.",
  ngoCollaborations:
    "Children from various NGOs are welcomed as honoured guests. Partner NGOs help the team understand what children enjoy and need.",
  volunteerOpportunities:
    "Students, alumni and community members can volunteer across activities, hospitality, registration, stage, media and logistics.",
};

/** Volunteer registration page content. */
export const volunteerContent = {
  why: [
    "Anandmela is powered by people who give their time with open hearts. Volunteering means being present for children, learning how a large community event comes together, and making friends who share your values.",
    "Whether it is your first event or your fifth, there is a place for you on the team. You will be supported by coordinators who have done this before.",
  ],
  responsibilities: [
    "Welcome children and families and guide them across the event zones",
    "Support activity desks and games, including setup and cleanup",
    "Assist with registration, hospitality and on-ground coordination",
    "Help stall operators and performers stay on schedule",
    "Support documentation with the media team, with consent and care",
  ],
  benefits: [
    "Hands-on experience in event planning and community service",
    "Opportunity to work with students, NGOs, clubs and alumni",
    "Meaningful memories and friendships that last beyond the day",
    "Recognition of participation, format to be confirmed by SSF",
  ],
  teamAreas: [
    { name: "Activities & Games", text: "Setting up and staffing games and workshop zones." },
    { name: "Hospitality & Food", text: "Coordinating food stalls, refreshments and guest comfort." },
    { name: "Registration & Welfare", text: "Welcome desks, guest flow and first-aid coordination." },
    { name: "Stage & Performances", text: "Scheduling, backstage support and performer care." },
    { name: "Media & Documentation", text: "Photography and storytelling, with consent." },
    { name: "Sponsorship & Partnerships", text: "Engaging partners and maintaining relationships." },
    { name: "Logistics & Venue", text: "Setup, signage, supplies and venue operations." },
  ],
  teamNote: "Team areas are indicative. Department leads and team structure will be confirmed by SSF.",
};

/** Stall registration page content. Pricing and approval policies are intentionally not stated. */
export const stallContent = {
  opportunities: [
    "Food and traditional snack stalls",
    "Refreshment and beverage counters",
    "Student-operated stalls",
    "NGO and community stalls",
    "Creative and merchandise stalls",
  ],
  eligibility: [
    "Eligibility criteria will be confirmed by SSF before registration opens.",
    "Food-related stalls will be asked to follow the food and hygiene requirements published with the registration form.",
  ],
  guidelines: [
    "Registration details, stall allocation and any requirements will be shared through the official registration form.",
    "Stall numbers and locations are allocated by the organisers and will be published before the event.",
    "Stall operators are expected to keep their space clean and to respect the child-friendly spirit of the day.",
  ],
  pricingNote:
    "Participation fees, approval timelines and allocation policies are not yet published. They will be confirmed by SSF.",
};

/** Donation page content. Tax-benefit status is not claimed here. */
export const donationContent = {
  why: [
    "Every game, workshop, meal and performance at Anandmela depends on generous support. Contributions help the team create a joyful, safe and well-run day for children and families.",
    "Your support says that childhood joy matters, and that a university can be a place where students practise care in public.",
  ],
  financial: [
    "General support for the day's activities and venue needs",
    "Activity-specific support, such as a games zone or a craft corner",
    "Support for food and refreshments for children and families",
  ],
  inKind: [
    "Gifts and educational materials for children",
    "Craft and art supplies for workshops",
    "Equipment and supplies for games and stages",
    "Creative resources such as printing or design support",
    "Volunteer time and skills",
  ],
  taxNote:
    "Any tax-benefit status for donations is not claimed on this website. Please confirm with the Social Service Forum or the university before making a donation for tax purposes.",
};

/** Alumni connect content. */
export const alumniContent = {
  headline: "Once a Part of Anandmela, Always a Part of the Joy.",
  intro:
    "Many of us remember the first time we walked through the gates of Anandmela. Whether you once led a stall, volunteered on the stage or simply cheered from the crowd, you are part of this story. We invite you to come back and help shape the next chapter.",
  ways: [
    { title: "Sponsor activities", text: "Support a game, workshop or performance zone that bears your name or your organisation's values." },
    { title: "Contribute resources", text: "Share supplies, equipment, food, gifts or creative resources that help the day run smoothly." },
    { title: "Mentor student teams", text: "Share your experience with the students who plan, lead and run Anandmela." },
    { title: "Operate stalls", text: "Bring a stall, a food counter or a craft corner back to campus." },
    { title: "Volunteer", text: "Give a day of your time on the ground with children, families and fellow volunteers." },
    { title: "Participate through your business", text: "Bring your organisation in as a partner, a supplier or a community supporter." },
  ],
  corporateNote:
    "Alumni who lead organisations are welcome to introduce corporate partners. Introductions are handled by the SSF team and are subject to official approval.",
};

/** Get Involved hub cards. */
export const getInvolvedCards = [
  {
    id: "volunteer",
    icon: "volunteer",
    title: "Volunteer",
    text: "Give your time to the on-ground team and help make the day joyful for every child.",
    href: "/volunteer",
    cta: "Volunteer with us",
  },
  {
    id: "stall",
    icon: "stall",
    title: "Register a stall",
    text: "Bring food, craft, merchandise or community stalls to the mela.",
    href: "/stall-registration",
    cta: "Stall information",
  },
  {
    id: "donate",
    icon: "donate",
    title: "Donate",
    text: "Support the day with financial contributions, materials and resources.",
    href: "/donations",
    cta: "Ways to contribute",
  },
  {
    id: "alumni",
    icon: "alumni",
    title: "Alumni participation",
    text: "Sponsor, mentor, operate a stall, volunteer or bring your business along.",
    href: "/alumni-connect",
    cta: "Alumni connect",
  },
  {
    id: "corporate",
    icon: "corporate",
    title: "Corporate partnerships",
    text: "Partner with a meaningful student-led initiative and create smiles at scale.",
    href: "/sponsorship",
    cta: "Partnership details",
  },
  {
    id: "ngo",
    icon: "ngo",
    title: "NGO participation",
    text: "NGO representatives can bring children to Anandmela or run a community stall. Share your interest with our team.",
    href: "/contact",
    cta: "Contact the team",
  },
];
