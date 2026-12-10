import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { validateEnquiry } from "@/lib/enquiry";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * POST /api/enquiries
 * Validates a sponsorship, alumni or contact enquiry on the server and stores it in PostgreSQL.
 * Returns 201 only after the row has been written. Nothing is simulated.
 */
export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ ok: false, error: "The request could not be read. Please try again." }, { status: 400 });
  }

  const result = validateEnquiry(raw);
  if (!result.ok) {
    return Response.json(
      { ok: false, error: "Please check the highlighted fields.", errors: result.errors },
      { status: 422 },
    );
  }

  const d = result.data;

  try {
    const [row] = await db
      .insert(enquiries)
      .values({
        kind: d.kind,
        name: d.name,
        organisation: d.organisation || null,
        designation: d.designation || null,
        email: d.email,
        phone: d.phone || null,
        category: d.category || null,
        supportType: d.supportType || null,
        estimatedContribution: d.estimatedContribution || null,
        details: d.details || null,
        message: d.message,
      })
      .returning({ id: enquiries.id });

    return Response.json({ ok: true, id: row.id }, { status: 201 });
  } catch (error) {
    console.error("[enquiries] insert failed", error);
    return Response.json(
      { ok: false, error: "We could not save your enquiry just now. Please try again in a few minutes." },
      { status: 500 },
    );
  }
}
