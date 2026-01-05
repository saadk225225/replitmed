import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(httpServer: Server, app: Express): Promise<Server> {
  app.get(api.stats.get.path, async (req, res) => {
    const stats = await storage.getStats();
    res.json(stats);
  });

  app.get(api.rules.list.path, async (req, res) => {
    const rules = await storage.getRulesWithCounts();
    res.json(rules);
  });

  app.get(api.cases.list.path, async (req, res) => {
    const cases = await storage.getCases();
    res.json(cases);
  });

  app.get(api.cases.get.path, async (req, res) => {
    const caseItem = await storage.getCase(Number(req.params.id));
    if (!caseItem) {
      return res.status(404).json({ message: "Case not found" });
    }
    res.json(caseItem);
  });

  app.get(api.patients.list.path, async (req, res) => {
    const patients = await storage.getPatients();
    res.json(patients);
  });

  app.get(api.patients.get.path, async (req, res) => {
    const patient = await storage.getPatient(Number(req.params.id));
    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }
    res.json(patient);
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingPatients = await storage.getPatients();
  if (existingPatients.length > 0) return;

  const patientsData = [
    { patientId: "PT001234", name: "John Doe", dateOfBirth: "1975-05-15", gender: "Male" },
    { patientId: "PT005678", name: "Jane Smith", dateOfBirth: "1982-11-22", gender: "Female" },
    { patientId: "PT002345", name: "Robert Johnson", dateOfBirth: "1960-03-10", gender: "Male" },
    { patientId: "PT008901", name: "Emily Davis", dateOfBirth: "1990-07-04", gender: "Female" },
    { patientId: "PT003456", name: "Michael Wilson", dateOfBirth: "1985-09-30", gender: "Male" },
    { patientId: "PT007654", name: "Sarah Brown", dateOfBirth: "1970-12-12", gender: "Female" },
  ];

  const createdPatients = [];
  for (const p of patientsData) {
    createdPatients.push(await storage.createPatient(p));
  }

  const existingRules = await storage.getRulesWithCounts();
  let createdRules = existingRules;
  if (existingRules.length === 0) {
    const rulesData = [
      { name: "Abnormal Lab – No Follow-Up", severity: "high" },
      { name: "Imaging Result – No Acknowledgment", severity: "high" },
      { name: "Referral Placed – No Completion", severity: "medium" },
      { name: "ED Discharge – High-Risk Test Pending", severity: "critical" },
    ];

    createdRules = [];
    for (const r of rulesData) {
      createdRules.push(await storage.createRule(r));
    }
  }

  const existingCases = await storage.getCases();
  if (existingCases.length === 0) {
    const casesData = [
      {
        caseNumber: "CASE-0023",
        patientId: "PT001234",
        ruleName: "Abnormal Lab – No Follow-Up",
        status: "open",
        severity: "high",
        owner: "Quality Team",
        department: "Cardiology",
        resultDescription: "Creatinine 2.8 mg/dL (ABNORMAL)",
        openedAt: new Date("2024-12-23"),
      },
      {
        caseNumber: "CASE-0022",
        patientId: "PT005678",
        ruleName: "Imaging Result – No Acknowledgment",
        status: "open",
        severity: "high",
        owner: "Dr. Smith",
        department: "Emergency",
        resultDescription: "Chest X-ray: Abnormal findings noted",
        openedAt: new Date("2024-12-27"),
      },
      {
        caseNumber: "CASE-0021",
        patientId: "PT002345",
        ruleName: "Referral Placed – No Completion",
        status: "escalated",
        severity: "medium",
        owner: "Care Coordination",
        department: "Primary Care",
        resultDescription: "Referral to Cardiology",
        openedAt: new Date("2024-12-20")
      },
      {
        caseNumber: "CASE-0020",
        patientId: "PT008901",
        ruleName: "ED Discharge – High-Risk Test Pending",
        status: "open",
        severity: "critical",
        owner: "ED Quality Team",
        department: "Emergency",
        resultDescription: "Blood culture pending post-discharge",
        openedAt: new Date("2025-01-01")
      },
      {
        caseNumber: "CASE-0019",
        patientId: "PT003456",
        ruleName: "Abnormal Lab – No Follow-Up",
        status: "in_progress",
        severity: "high",
        owner: "Quality Team",
        department: "Oncology",
        resultDescription: "WBC 15.2 K/uL (HIGH)",
        openedAt: new Date("2024-12-29")
      },
      {
        caseNumber: "CASE-0018",
        patientId: "PT007654",
        ruleName: "Imaging Result – No Acknowledgment",
        status: "escalated",
        severity: "high",
        owner: "Dr. Johnson",
        department: "Surgery",
        resultDescription: "CT Scan: Concerning mass identified",
        openedAt: new Date("2024-12-24")
      }
    ];

    for (const c of casesData) {
      const rule = createdRules.find(r => r.name === c.ruleName);
      const patient = createdPatients.find(p => p.patientId === c.patientId);
      if (rule) {
        await storage.createCase({
          caseNumber: c.caseNumber,
          patientId: c.patientId,
          patientRefId: patient?.id,
          ruleId: rule.id,
          status: c.status,
          severity: c.severity,
          owner: c.owner,
          department: c.department,
          resultDescription: c.resultDescription,
          openedAt: c.openedAt,
        });
      }
    }
  }
}
