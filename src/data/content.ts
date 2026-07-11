// Edit this file to update your portfolio content.

export const profile = {
  name: "Shing Him Wong",
  title: "Product Manager | B2B SaaS | Product Operations & Delivery",
  location: "Tallinn, Estonia · Europe Remote",
  bio: "Product Manager with 8+ years turning business needs into clear product scope, prioritized backlogs, and shipped B2B SaaS software — across ERP, POS, WMS, logistics, fintech, and digital banking. PMP certified, and fluent in English, Cantonese, and Mandarin.",
  skills: [
    "PMP Certified",
    "B2B SaaS",
    "ERP · POS · WMS",
    "Billing & Invoicing",
    "Cross-functional Delivery",
  ],
  email: "shinghim.wong329@gmail.com",
  resumeUrl: "/resume.pdf",
  social: [
    { label: "GitHub", url: "https://github.com/shinghim329?tab=repositories" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/shing-him-w-50626b102/" },
  ],
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    title: "Pure Hockey × ERPLY Platform Launch",
    description:
      "Flagship enterprise implementation across ERPLY POS, WMS, NetSuite, ShipEngine, Worldpay/OmniToken, Sovos tax, and RF-SMART/LPN workflows. Coordinated across POS, WMS, NetSuite, integration, hardware, and client operations teams, managing go-live blockers, UAT, and production readiness for a complex multi-system retail launch.",
    tags: ["ERP", "POS", "WMS", "NetSuite", "Integrations", "Go-live"],
  },
  {
    title: "GOERP Platform & Internal App Leadership",
    description:
      "Led product direction across GOERP's POS, WMS, CRM, RAJI, and dashboard apps — defining permissions, UI behavior, reusable workflow patterns, and delivery processes that improved cross-team consistency and reduced friction.",
    tags: ["Platform PM", "Internal Tools", "Governance", "B2B SaaS"],
  },
  {
    title: "RAJI — Internal Ticketing & Workflow Platform",
    description:
      "A JIRA-like internal work management platform. Defined dashboard concepts for active, deadline-approaching, and aging tickets, and designed permission structures across Admin, Manager, User, and Support Trainee roles.",
    tags: ["Workflow PM", "Permissions", "Dashboards", "UX Clarity"],
  },
  {
    title: "Dklaro — Get Paid Redesign",
    description:
      "An interactive Phase 1 prototype for Dklaro, an invoice automation platform for small businesses. Redesigns the invoice flow from 9 steps across 3 pages down to 3 taps on 1 screen, based on persona research and a walkthrough of the live product.",
    tags: ["Product Advisory", "UX Redesign", "Prototype", "Fintech"],
    link: "/dklaro/",
  },
];

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  description: string;
};

export const experience: ExperienceItem[] = [
  {
    role: "Team Lead Manager / GOERP Platform Owner",
    company: "ERPLY Retail Software",
    period: "Aug 2024 — Jun 2026",
    description:
      "Led delivery for ERPLY's GOERP application framework, coordinating 20+ developers across distributed teams. Owned product direction for the internal Billing App (template engine, annual billing logic, invoicing workflows) and coordinated go-live readiness for enterprise clients across Europe and the US.",
  },
  {
    role: "Product Manager & Team Lead — Service Management Application",
    company: "ERPLY Retail Software",
    period: "Nov 2022 — Aug 2024",
    description:
      "Owned product improvements for ERPLY's internal service management and workflow tools — ticketing, permissions, reporting, dashboards — gathering requirements from support, project, and business stakeholders and prioritizing by business impact and feasibility.",
  },
  {
    role: "Product Advisor (Independent)",
    company: "Dklaro",
    period: "Ongoing",
    description:
      "Supporting Dklaro, an invoice automation platform for small businesses, with product analysis and roadmap definition — assessing feature priorities, workflow gaps, and go-to-market readiness.",
  },
  {
    role: "Product Manager",
    company: "Outvio",
    period: "Mar 2022 — Nov 2022",
    description:
      "Managed product requirements and delivery coordination for courier and CMS integrations in a B2B SaaS logistics platform, translating operational and customer requirements into practical improvements for e-commerce and post-purchase workflows.",
  },
  {
    role: "Product Owner",
    company: "Yolo Group",
    period: "Aug 2021 — Mar 2022",
    description:
      "Gathered requirements from business stakeholders and account teams, prioritized work by value and feasibility, and coordinated launch, QA, and technical teams through UAT and release execution.",
  },
  {
    role: "Project Manager — Account Management",
    company: "Yolo Group",
    period: "Jul 2020 — Aug 2021",
    description:
      "Supported key business accounts through project coordination, stakeholder reporting, and operational improvement — clarifying priorities and tracking follow-up to deliver customer-facing outcomes.",
  },
  {
    role: "Assistant Manager, Digital Banking",
    company: "Fubon Bank (Hong Kong) Ltd.",
    period: "Apr 2019 — Oct 2019",
    description:
      "Coordinated Internet Banking and Mobile Banking product improvements, working with business and IT teams on QA, rollout planning, and requirement clarification.",
  },
  {
    role: "e-Banking Officer",
    company: "Fubon Bank (Hong Kong) Ltd.",
    period: "Feb 2017 — Apr 2019",
    description:
      "Supported e-banking rollout, QA, management reporting, and promotion coordination for digital banking operations.",
  },
  {
    role: "BBA, Marketing",
    company: "The Hong Kong Polytechnic University",
    period: "2013 — 2017",
    description: "Upper Second Class Honours.",
  },
];
