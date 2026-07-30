import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  jobTitle?: string;
  teamSize?: string;
  programInterest?: string;
  phone?: string;
  message?: string;
  createdAt: string;
}

// In-memory leads database initialized with sample corporate inquiries
const leadsDatabase: Lead[] = [
  {
    id: "lead-101",
    name: "Aarav Sharma",
    email: "aarav.sharma@techcorp.com",
    company: "TechCorp Systems",
    jobTitle: "VP of Engineering",
    teamSize: "50-200",
    programInterest: "Generative AI & LLM Architecture",
    phone: "+91 98765 43210",
    message: "Looking to upskill 80 software engineers on GenAI integration and prompt engineering.",
    createdAt: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: "lead-102",
    name: "Elena Rostova",
    email: "elena.r@globalfin.io",
    company: "GlobalFin Solutions",
    jobTitle: "Head of Learning & Development",
    teamSize: "200-500",
    programInterest: "Enterprise Data Science & Analytics",
    phone: "+1 415 555 0192",
    message: "Need a custom 8-week bootcamp for our business intelligence and quantitative analysis teams.",
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  }
];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Submit Lead API
  app.post("/api/leads", (req, res) => {
    const { name, email, company, jobTitle, teamSize, programInterest, phone, message } = req.body || {};

    if (!name || !email || !company) {
      return res.status(400).json({
        error: "Missing required fields: Name, Work Email, and Company Name are required.",
      });
    }

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        error: "Please provide a valid work email address.",
      });
    }

    const newLead: Lead = {
      id: `lead-${Date.now()}`,
      name: String(name).trim(),
      email: String(email).trim(),
      company: String(company).trim(),
      jobTitle: jobTitle ? String(jobTitle).trim() : undefined,
      teamSize: teamSize ? String(teamSize).trim() : "10-50",
      programInterest: programInterest ? String(programInterest).trim() : "Custom Enterprise Upskilling",
      phone: phone ? String(phone).trim() : undefined,
      message: message ? String(message).trim() : undefined,
      createdAt: new Date().toISOString(),
    };

    leadsDatabase.unshift(newLead);

    return res.status(201).json({
      success: true,
      message: "Lead inquiry submitted successfully. An Accredian Enterprise advisor will contact you within 24 hours.",
      lead: newLead,
      totalLeads: leadsDatabase.length,
    });
  });

  // Get All Submitted Leads (for evaluator preview / admin inspector)
  app.get("/api/leads", (req, res) => {
    res.json({
      success: true,
      leads: leadsDatabase,
      count: leadsDatabase.length,
    });
  });

  // Reset demo leads
  app.post("/api/leads/reset", (req, res) => {
    leadsDatabase.length = 0;
    res.json({ success: true, message: "Leads database reset successfully." });
  });

  // Vite middleware for development vs static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Accredian Enterprise server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
