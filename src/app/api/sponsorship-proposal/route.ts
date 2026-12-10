import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { contactConfig, coordinators, eventConfig, siteUrl } from "@/config/siteConfig";
import { ssfContent, aboutNarrative } from "@/data/content";
import { impactStats } from "@/data/impact";
import {
  PROPOSAL_STATUS_LABEL,
  benefitsDisclaimer,
  partnershipBenefits,
  partnershipOpportunities,
  sponsorshipCategories,
} from "@/data/sponsors";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FILENAME = "Anandmela-2027-Sponsorship-Proposal-DRAFT.pdf";

// Colour palette (converted from the brand hex values).
const ROYAL = rgb(0.145, 0.29, 0.529);
const MARIGOLD = rgb(0.957, 0.725, 0.259);
const VERMILION = rgb(0.78, 0.275, 0.196);
const CREAM = rgb(1, 0.973, 0.914);
const BROWN = rgb(0.224, 0.169, 0.145);
const BROWN_SOFT = rgb(0.42, 0.353, 0.318);

const PAGE_W = 595.28; // A4
const PAGE_H = 841.89;
const MARGIN = 56;
const CONTENT_W = PAGE_W - MARGIN * 2;

/** Keeps only characters that the standard PDF fonts can encode (WinAnsi). */
function safe(text: string): string {
  return text.replace(/[^\x20-\x7E\u00A0-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026]/g, "");
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = safe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && font.widthOfTextAtSize(candidate, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Minimal flowing-text writer with page breaks, header band and footer on each page. */
class ProposalWriter {
  private page!: PDFPage;
  private y = 0;

  constructor(
    private readonly doc: PDFDocument,
    private readonly regular: PDFFont,
    private readonly bold: PDFFont,
  ) {
    this.newPage();
  }

  private newPage() {
    this.page = this.doc.addPage([PAGE_W, PAGE_H]);
    this.page.drawRectangle({ x: 0, y: PAGE_H - 62, width: PAGE_W, height: 62, color: ROYAL });
    this.page.drawRectangle({ x: 0, y: PAGE_H - 66, width: PAGE_W, height: 4, color: MARIGOLD });
    this.page.drawText("ANANDMELA 2027", { x: MARGIN, y: PAGE_H - 38, size: 14, font: this.bold, color: CREAM });
    this.page.drawText("Sponsorship proposal · DRAFT", {
      x: MARGIN,
      y: PAGE_H - 52,
      size: 8.5,
      font: this.regular,
      color: MARIGOLD,
    });
    this.page.drawText(safe(`DRAFT — ${PROPOSAL_STATUS_LABEL}. Not a confirmed sponsorship package.`), {
      x: MARGIN,
      y: 30,
      size: 7.5,
      font: this.regular,
      color: BROWN_SOFT,
    });
    this.y = PAGE_H - 62 - 46;
  }

  private ensure(height: number) {
    if (this.y - height < 60) this.newPage();
  }

  heading(text: string, size = 22) {
    this.ensure(size + 24);
    this.page.drawText(safe(text), { x: MARGIN, y: this.y - size, size, font: this.bold, color: BROWN });
    this.y -= size + 12;
  }

  subheading(text: string) {
    this.ensure(30);
    this.y -= 6;
    this.page.drawText(safe(text).toUpperCase(), { x: MARGIN, y: this.y - 11, size: 10, font: this.bold, color: VERMILION });
    this.y -= 22;
  }

  para(text: string, size = 10.5, color = BROWN_SOFT) {
    for (const line of wrap(text, this.regular, size, CONTENT_W)) {
      this.ensure(size * 1.6);
      this.page.drawText(line, { x: MARGIN, y: this.y - size, size, font: this.regular, color });
      this.y -= size * 1.6;
    }
    this.y -= 6;
  }

  bullets(items: string[], size = 10.5) {
    for (const item of items) {
      const lines = wrap(item, this.regular, size, CONTENT_W - 16);
      lines.forEach((line, i) => {
        this.ensure(size * 1.6);
        if (i === 0) {
          this.page.drawCircle({ x: MARGIN + 3, y: this.y - size * 0.35, size: 2.2, color: VERMILION });
        }
        this.page.drawText(line, { x: MARGIN + 16, y: this.y - size, size, font: this.regular, color: BROWN_SOFT });
        this.y -= size * 1.6;
      });
      this.y -= 3;
    }
    this.y -= 6;
  }

  pair(label: string, value: string) {
    const valueLines = wrap(value, this.regular, 10.5, CONTENT_W - 150);
    this.ensure(valueLines.length * 15 + 8);
    this.page.drawText(safe(label), { x: MARGIN, y: this.y - 10.5, size: 10.5, font: this.bold, color: BROWN });
    valueLines.forEach((line, i) => {
      this.page.drawText(line, { x: MARGIN + 150, y: this.y - 10.5 - i * 15, size: 10.5, font: this.regular, color: BROWN_SOFT });
    });
    this.y -= valueLines.length * 15 + 8;
  }

  rule() {
    this.ensure(14);
    this.page.drawLine({
      start: { x: MARGIN, y: this.y - 4 },
      end: { x: PAGE_W - MARGIN, y: this.y - 4 },
      thickness: 0.8,
      color: MARIGOLD,
    });
    this.y -= 16;
  }

  gap(height = 10) {
    this.y -= height;
  }
}

export async function GET() {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  doc.setTitle(`Anandmela ${eventConfig.year} — Sponsorship Proposal (Draft)`);
  doc.setAuthor("Social Service Forum (SSF), Ahmedabad University");
  doc.setSubject("Anandmela 2027 sponsorship proposal — DRAFT, subject to official approval");
  doc.setKeywords(["Anandmela", "SSF", "Ahmedabad University", "sponsorship", "CSR", "draft"]);
  doc.setCreator("Anandmela 2027 website");

  const w = new ProposalWriter(doc, regular, bold);

  // 1. Introduction
  w.heading(`Anandmela ${eventConfig.year}`, 30);
  w.para(eventConfig.theme, 13, VERMILION);
  w.para(`Status: ${PROPOSAL_STATUS_LABEL}. This document is a draft for discussion and does not constitute a confirmed sponsorship offer.`, 9.5);
  w.rule();

  w.subheading("Introduction to Anandmela");
  for (const chapter of aboutNarrative) {
    w.para(chapter.heading, 10.5, BROWN);
    for (const p of chapter.paragraphs) w.para(p);
  }

  // 2. SSF introduction
  w.subheading("Introduction to the Social Service Forum");
  w.para(ssfContent.intro);
  w.para(`Vision: ${ssfContent.vision}`);
  w.para("Mission:");
  w.bullets(ssfContent.mission);
  w.para(`Note: ${ssfContent.draftNote}`, 9);

  // 3. Event details
  w.subheading("Event details");
  w.pair("Event", eventConfig.title);
  w.pair("Date", eventConfig.date);
  w.pair("Timings", eventConfig.timings);
  w.pair("Venue", eventConfig.venue);
  w.pair("Organiser", eventConfig.organiser);
  w.pair("Institution", eventConfig.institution);
  w.gap(4);

  // 4. Social impact purpose
  w.subheading("Social impact purpose");
  w.para(
    "Anandmela exists so that children from various NGOs can spend a day of colour, games, food and performance that feels entirely their own. Joy builds confidence, friendship and the belief that they can dream big. Partners help make that day possible.",
  );

  // 5. Proposed sponsorship categories
  w.subheading("Proposed sponsorship categories — subject to official approval");
  for (const c of sponsorshipCategories) {
    w.para(c.name, 10.5, BROWN);
    w.para(c.summary);
  }

  // 6. Partnership opportunities
  w.subheading("Partnership opportunities");
  w.bullets(partnershipOpportunities.map((o) => `${o.title}: ${o.text}`));

  // 7. Proposed benefits
  w.subheading("Proposed benefits — subject to approval");
  w.bullets(partnershipBenefits.map((b) => `${b.title}: ${b.text}`));
  w.para(benefitsDisclaimer, 9);

  // 8. Impact statistics
  w.subheading("Impact statistics");
  for (const s of impactStats) {
    w.pair(s.label, s.value ?? "[To be verified by SSF]");
  }
  w.para("Only verified figures are shown. Placeholders will be replaced once confirmed.", 9);

  // 9. Official contacts
  w.subheading("Official contacts");
  for (const c of coordinators) w.pair(c.name, c.phone);
  w.pair("Email", contactConfig.email || "[To be confirmed by SSF]");
  w.pair("Website", siteUrl.startsWith("http://localhost") ? "[Official website to be confirmed]" : siteUrl);

  doc.setModificationDate(new Date());
  const bytes = await doc.save();

  return new Response(Buffer.from(bytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${FILENAME}"`,
      "Cache-Control": "public, max-age=3600",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
