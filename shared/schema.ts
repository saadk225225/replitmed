import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const rules = pgTable("rules", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  severity: text("severity").notNull(), // critical, high, medium, low
});

export const cases = pgTable("cases", {
  id: serial("id").primaryKey(),
  caseNumber: text("case_number").notNull(),
  patientId: text("patient_id").notNull(),
  ruleId: integer("rule_id").notNull(), // Intentionally not using FK constraint in Drizzle definition to avoid circular dependency issues during simple setup, but logical relationship exists
  status: text("status").notNull(), // open, escalated, in_progress, resolved
  severity: text("severity").notNull(), // critical, high, medium, low
  owner: text("owner").notNull(),
  department: text("department").notNull(),
  resultDescription: text("result_description").notNull(),
  openedAt: timestamp("opened_at").notNull(),
});

export const rulesRelations = relations(rules, ({ many }) => ({
  cases: many(cases),
}));

export const casesRelations = relations(cases, ({ one }) => ({
  rule: one(rules, {
    fields: [cases.ruleId],
    references: [rules.id],
  }),
}));

export const insertRuleSchema = createInsertSchema(rules).omit({ id: true });
export const insertCaseSchema = createInsertSchema(cases).omit({ id: true });

export type Rule = typeof rules.$inferSelect;
export type InsertRule = z.infer<typeof insertRuleSchema>;
export type Case = typeof cases.$inferSelect;
export type InsertCase = z.infer<typeof insertCaseSchema>;

export type CaseWithRule = Case & { rule: Rule };
