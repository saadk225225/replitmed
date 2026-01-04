import { cases, rules, patients, type Case, type InsertCase, type Rule, type InsertRule, type Patient, type InsertPatient, type CaseWithRule } from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  getStats(): Promise<{
    totalOpen: number;
    inProgress: number;
    critical: number;
    resolved: number;
  }>;
  getRulesWithCounts(): Promise<(Rule & { count: number })[]>;
  getPatients(): Promise<Patient[]>;
  getCases(): Promise<CaseWithRule[]>;
  getCase(id: number): Promise<CaseWithRule | undefined>;
  createRule(rule: InsertRule): Promise<Rule>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  createCase(c: InsertCase): Promise<Case>;
}

export class DatabaseStorage implements IStorage {
  async getStats(): Promise<{ totalOpen: number; inProgress: number; critical: number; resolved: number }> {
    const allCases = await db.select().from(cases);
    return {
      totalOpen: allCases.filter(c => c.status === 'open' || c.status === 'escalated').length,
      inProgress: allCases.filter(c => c.status === 'in_progress').length,
      critical: allCases.filter(c => c.severity === 'critical').length,
      resolved: 15,
    };
  }

  async getRulesWithCounts(): Promise<(Rule & { count: number })[]> {
    const allRules = await db.select().from(rules);
    const rulesWithCounts = await Promise.all(allRules.map(async (rule) => {
      const countResult = await db.select({ count: sql<number>`count(*)` }).from(cases).where(eq(cases.ruleId, rule.id));
      const count = Number(countResult[0].count);
      return { ...rule, count };
    }));
    return rulesWithCounts;
  }

  async getPatients(): Promise<Patient[]> {
    return await db.select().from(patients);
  }

  async getCases(): Promise<CaseWithRule[]> {
    const result = await db.select().from(cases)
      .innerJoin(rules, eq(cases.ruleId, rules.id))
      .innerJoin(patients, eq(cases.patientId, patients.id));
    return result.map(({ cases, rules, patients }) => ({ ...cases, rule: rules, patient: patients }));
  }

  async getCase(id: number): Promise<CaseWithRule | undefined> {
    const result = await db.select().from(cases)
      .innerJoin(rules, eq(cases.ruleId, rules.id))
      .innerJoin(patients, eq(cases.patientId, patients.id))
      .where(eq(cases.id, id));
    if (result.length === 0) return undefined;
    return { ...result[0].cases, rule: result[0].rules, patient: result[0].patients };
  }

  async createRule(rule: InsertRule): Promise<Rule> {
    const [newRule] = await db.insert(rules).values(rule).returning();
    return newRule;
  }

  async createPatient(patient: InsertPatient): Promise<Patient> {
    const [newPatient] = await db.insert(patients).values(patient).returning();
    return newPatient;
  }

  async createCase(c: InsertCase): Promise<Case> {
    const [newCase] = await db.insert(cases).values(c).returning();
    return newCase;
  }
}

export const storage = new DatabaseStorage();
