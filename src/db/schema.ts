import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

/**
 * Enquiries submitted through the website forms
 * (sponsorship, alumni connect and general contact).
 * Rows are only created after a server-side validated submission.
 */
export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  kind: varchar("kind", { length: 32 }).notNull(),
  name: varchar("name", { length: 120 }).notNull(),
  organisation: varchar("organisation", { length: 200 }),
  designation: varchar("designation", { length: 120 }),
  email: varchar("email", { length: 254 }).notNull(),
  phone: varchar("phone", { length: 32 }),
  category: varchar("category", { length: 160 }),
  supportType: varchar("support_type", { length: 160 }),
  estimatedContribution: varchar("estimated_contribution", { length: 160 }),
  details: varchar("details", { length: 200 }),
  message: text("message").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export type Enquiry = typeof enquiries.$inferSelect;
export type NewEnquiry = typeof enquiries.$inferInsert;
