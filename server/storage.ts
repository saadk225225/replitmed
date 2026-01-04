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
  getCases(): Promise<CaseWithRule[]>;
  getCase(id: number): Promise<CaseWithRule | undefined>;
  getPatients(): Promise<Patient[]>;
  getPatient(id: number): Promise<Patient | undefined>;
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

  async getCases(): Promise<CaseWithRule[]> {
    const result = await db.select().from(cases)
      .leftJoin(rules, eq(cases.ruleId, rules.id))
      .leftJoin(patients, eq(cases.patientRefId, patients.id));
    
    return result.map(({ cases, rules, patients }) => ({ 
      ...cases, 
      rule: rules!, 
      patient: patients || undefined 
    }));
  }

  async getCase(id: number): Promise<CaseWithRule | undefined> {
    const result = await db.select().from(cases)
      .leftJoin(rules, eq(cases.ruleId, rules.id))
      .leftJoin(patients, eq(cases.patientRefId, patients.id))
      .where(eq(cases.id, id));
    
    if (result.length === 0) return undefined;
    const { cases: c, rules: r, patients: p } = result[0];
    return { ...c, rule: r!, patient: p || undefined };
  }

  async getPatients(): Promise<Patient[]> {
    return await db.select().from(patients);
  }

  async getPatient(id: number): Promise<Patient | undefined> {
    const [p] = await db.select().from(patients).where(eq(patients.id, id));
    return p;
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
