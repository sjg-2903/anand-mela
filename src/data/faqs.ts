/**
 * FAQ content. Answers use verified information only. Pending items are clearly marked.
 * Edit here to update the FAQ page and the contact cross-links.
 */

export type Faq = { id: string; question: string; answer: string };

export const faqs: Faq[] = [
  {
    id: "what",
    question: "What is Anandmela?",
    answer:
      "Anandmela is the flagship social impact initiative of the Social Service Forum (SSF), Ahmedabad University. It is a celebration of culture, joy and togetherness, where children from various NGOs enjoy traditional games, food, creative workshops and performances, with the help of students and volunteers.",
  },
  {
    id: "organiser",
    question: "Who organises Anandmela?",
    answer:
      "Anandmela is organised by the Social Service Forum (SSF) at Ahmedabad University. The official coordinators and hosts are Akshay Gothi, Aarchi Bhanushali and Aradhya Somani.",
  },
  {
    id: "when",
    question: "When is Anandmela 2027?",
    answer: "Anandmela 2027 takes place on 25 January 2027.",
  },
  {
    id: "where",
    question: "Where will it take place?",
    answer: "The event takes place at AMSOM, East Campus, Ahmedabad University. Directions and venue details will be shared on the Contact page.",
  },
  {
    id: "timings",
    question: "What are the event timings?",
    answer: "The event runs from 8:00 AM to 6:00 PM on 25 January 2027.",
  },
  {
    id: "who",
    question: "Who can participate?",
    answer:
      "Anandmela welcomes children from partner NGOs, Ahmedabad University students, alumni, volunteers, local businesses, stall operators, families and partners. Visitor and attendance details for families are pending confirmation by SSF.",
  },
  {
    id: "volunteer",
    question: "How can I volunteer?",
    answer:
      "Visit the Volunteer page to learn about responsibilities, benefits and team areas. The volunteer registration link will be enabled on that page once it is confirmed. Until then, you can reach the coordinators through the Contact page.",
  },
  {
    id: "stall",
    question: "How can I register a stall?",
    answer:
      "Visit the Stall Registration page for opportunities and categories. Eligibility, participation guidelines and fees are pending confirmation by SSF, and the registration link will be enabled once it is available.",
  },
  {
    id: "alumni",
    question: "Can alumni participate?",
    answer:
      "Yes. Alumni can sponsor activities, contribute resources, mentor student teams, operate stalls, volunteer and participate through their businesses. Share your interest through the Alumni Connect page.",
  },
  {
    id: "sponsor",
    question: "How can an organisation become a sponsor?",
    answer:
      "Organisations can explore the proposed partnership categories and download the sponsorship proposal from the Sponsorship page, then send an enquiry. Categories and benefits are proposed and subject to official approval; agreed terms will be defined with each partner.",
  },
  {
    id: "donate",
    question: "How can I contribute through donations?",
    answer:
      "The Donations page explains financial and in-kind contributions. The payment gateway, UPI details and QR code will be published there once they are officially configured. Please do not share payment details from unofficial sources.",
  },
  {
    id: "ngo",
    question: "How can NGOs participate?",
    answer:
      "NGO representatives can share their interest with the coordinators through the Contact page, selecting the NGO participation topic. Details about bringing children and running community stalls are pending confirmation by SSF.",
  },
  {
    id: "contact",
    question: "Whom should I contact for further information?",
    answer:
      "Please contact the official coordinators: Akshay Gothi (+91 91063 86995), Aarchi Bhanushali (+91 97270 18754) or Aradhya Somani (+91 70737 39291). An official email address will be shown on the Contact page once confirmed.",
  },
];
