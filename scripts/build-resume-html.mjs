/**
 * Generates resume/VaibhavMore_Resume.html, the one-page resume. Edit the content or the design here, not in the
 * generated file.
 *
 *   pnpm resume:pdf          generates the HTML, then prints it (needs `pnpm dev` running for the font)
 *
 * Layout: a light header, a full-width summary, then a wide column (experience, projects, education) and a narrow
 * one (skills). Both columns spread their blocks down to the bottom edge, so there is never dead space. The markup
 * reads straight down in the order a parser expects, with real text, standard headings, no tables and no images
 * (the icons are decorative SVG).
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The years of experience come from the same CAREER_START the site uses, so the resume and the site never drift
// apart and nothing here needs editing when a new year rolls over. Same maths as yearsSince() in src/lib/format.ts.
const careerStart = /CAREER_START\s*=\s*"(\d{4})-(\d{2})"/.exec(
  readFileSync("src/data/profile.ts", "utf8"),
);
if (!careerStart) throw new Error("CAREER_START not found in src/data/profile.ts");
const today = new Date();
const years = Math.floor(
  ((today.getUTCFullYear() - Number(careerStart[1])) * 12 +
    (today.getUTCMonth() + 1 - Number(careerStart[2]))) /
    12,
);

const icons = {
  phone:
    "M6.6 2.9 9.2 8c.3.6.1 1.3-.4 1.7l-1.2 1a14.8 14.8 0 0 0 5.7 5.7l1-1.2c.4-.5 1.1-.7 1.7-.4l5.1 2.6c.6.3 1 1 .8 1.7l-.6 2.4c-.2.8-.9 1.4-1.8 1.4C9.4 22.9 1.1 14.6 1.1 4.5c0-.9.6-1.6 1.4-1.8l2.4-.6c.7-.2 1.4.1 1.7.8Z",
  mail: "M4 5h16c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2Zm8 8.2 8.7-5.4c-.3-.5-.8-.8-1.4-.8H4.7c-.6 0-1.1.3-1.4.8l8.7 5.4Zm0 2.1L3 9.7V17c0 .6.4 1 1 1h16c.6 0 1-.4 1-1V9.7l-9 5.6Z",
  pin: "M12 2a8 8 0 0 0-8 8c0 5.8 8 12 8 12s8-6.2 8-12a8 8 0 0 0-8-8Zm0 11.2A3.2 3.2 0 1 1 12 6.8a3.2 3.2 0 0 1 0 6.4Z",
  globe:
    "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 9h-3.2a15 15 0 0 0-1.1-5A8.1 8.1 0 0 1 18.9 11ZM12 4c.8 1.2 1.4 3.6 1.6 7h-3.2C10.6 7.6 11.2 5.2 12 4Zm-2.6 2a15 15 0 0 0-1.1 5H5.1A8.1 8.1 0 0 1 9.4 6ZM5.1 13h3.2a15 15 0 0 0 1.1 5A8.1 8.1 0 0 1 5.1 13ZM12 20c-.8-1.2-1.4-3.6-1.6-7h3.2c-.2 3.4-.8 5.8-1.6 7Zm2.6-2a15 15 0 0 0 1.1-5h3.2a8.1 8.1 0 0 1-4.3 5Z",
  linkedin:
    "M4.8 3h14.4A1.8 1.8 0 0 1 21 4.8v14.4a1.8 1.8 0 0 1-1.8 1.8H4.8A1.8 1.8 0 0 1 3 19.2V4.8A1.8 1.8 0 0 1 4.8 3Zm3 6.3a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2Zm1.4 9.1v-7.7H6.5v7.7h2.7Zm4.4 0v-4.2c0-1.1.5-1.8 1.5-1.8.9 0 1.3.7 1.3 1.8v4.2h2.7v-4.7c0-2.5-1.3-3.6-3.1-3.6-1.4 0-2.1.8-2.4 1.3v-.8H11v7.7h2.6Z",
  github:
    "M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.9.6-3.5-1.2-3.5-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 0 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 3 .9.1-.6.4-1.1.7-1.3-2.3-.3-4.7-1.2-4.7-5A3.9 3.9 0 0 1 6.6 8c-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.8 9.8 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7a3.9 3.9 0 0 1 1 2.7c0 3.8-2.4 4.7-4.7 5 .4.3.7.9.7 1.8V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z",
  youtube:
    "M21.6 7.2c-.2-.9-.9-1.5-1.8-1.7C18.2 5 12 5 12 5s-6.2 0-7.8.5c-.9.2-1.6.9-1.8 1.7C2 8.8 2 12 2 12s0 3.2.4 4.8c.2.9.9 1.5 1.8 1.7 1.6.5 7.8.5 7.8.5s6.2 0 7.8-.5c.9-.2 1.6-.9 1.8-1.7.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z",
};
const glyph = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="${icons[name]}"/></svg>`;
const ARROW =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Phone, email and portfolio are shown in full; the profile links are short labels over the real URL.
const contact = [
  ["phone", "+91-8308481276", "tel:+918308481276"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/in/vaibhav131/"],
  ["mail", "mvaibhav131@gmail.com", "mailto:mvaibhav131@gmail.com"],
  ["github", "GitHub", "https://github.com/mvaibhav131"],
  ["globe", "vaibhavmore.in", "https://vaibhavmore.in"],
  ["youtube", "YouTube", "https://www.youtube.com/@mvaibhav131"],
];

const summary = `Senior Full Stack &amp; AI Engineer with <b>${years}+ years</b> in energy, fintech, EdTech and research funding. <b>TypeScript</b> end to end on <b>Azure, AWS and GCP</b>; LLM features with <b>RAG, MCP and agents</b>; AI-first with Cursor, Copilot, Claude.`;

const core =
  "<b>TypeScript</b>, <b>JavaScript</b>, <b>React</b>, <b>Next.js</b>, <b>Node.js</b>, <b>Fastify</b>, <b>Agentic AI</b>, <b>LLMs</b>, <b>RAG</b>, <b>MCP</b>, <b>AI Agents</b>, <b>Tool Calling</b>, <b>LangGraph</b>, <b>Vector Search</b>, <b>Claude</b>, <b>OpenAI</b>, <b>Cursor</b>, <b>GitHub Copilot</b>, <b>Claude Code</b>, <b>Azure</b>, <b>AWS</b>, <b>GCP</b>, <b>Terraform</b>, <b>Docker</b>, <b>Kubernetes</b>, <b>CI/CD</b>, <b>PostgreSQL</b>, <b>MongoDB</b>, <b>Playwright</b>, <b>Microservices</b>, <b>System Design</b>";

const roles = [
  {
    company: 'Kerv Digital <span class="aka">(Cloudthing India Pvt Ltd)</span>',
    title: "Senior Software Engineer",
    when: "Dec 2025 - Present",
    points: [
      "<b>Lead architecture</b>: <b>TypeScript</b>, <b>React</b>, Vite, <b>Node.js</b>, <b>Fastify</b> APIs",
      "<b>Azure + AWS</b>, <b>Terraform</b> IaC; event-driven, <b>serverless</b> services",
      "<b>Bamboo</b> CI/CD, <b>SonarQube</b> gates, <b>feature flags</b>; <b>Playwright</b> E2E",
      "<b>AI-first</b>: Cursor, Copilot, Claude Code; <b>agentic AI</b>, <b>MCP</b>, <b>RAG</b>, <b>LLMs</b>",
      "<b>Lead system design</b> decisions; <b>code reviews</b>, <b>mentoring</b>, sprints",
    ],
  },
  {
    company: "Esyasoft Technologies",
    title: "Senior Software Engineer",
    when: "Jun 2023 - Dec 2025",
    points: [
      "Led front end: <b>React, Next.js, Redux Toolkit, TypeScript</b>",
      "<b>REST APIs</b>: <b>Node.js</b>, Express, <b>PostgreSQL</b>, SQL Server; <b>AWS</b>",
      "Testing strategy that cut regressions; <b>mentoring</b>, interviews",
    ],
  },
  {
    company: "GrowthPal Technologies",
    title: "Software Engineer",
    when: "Nov 2022 - May 2023",
    points: [
      "<b>React</b>, <b>Next.js</b>; Node.js/NestJS <b>REST/GraphQL</b>, 2FA, AWS SES",
      "<b>Kubernetes</b>; <b>MongoDB</b>, PostgreSQL, Hasura; Jest, Cypress",
    ],
  },
  {
    company: "Cognizant Technology Solutions",
    title: "Software Developer",
    when: "Aug 2021 - Oct 2022",
    points: [
      "Intern Aug 2021 - Feb 2022, full-time from Feb 2022",
      "<b>JavaScript</b> tools; <b>SQL</b>, stored procedures on Oracle, MySQL",
    ],
  },
];

const projects = [
  {
    name: "UKRI Research Funding Platform",
    link: "https://www.ukri.org/",
    tag: "Government · Research &amp; Innovation",
    points: [
      "Own <b>architecture</b> &amp; delivery: <b>TypeScript</b>, React, Vite, <b>Fastify</b>",
      "<b>Azure + AWS</b> multi-cloud via <b>Terraform</b>; event-driven, <b>serverless</b>",
      "<b>Bamboo</b> CI/CD with <b>SonarQube</b> gates; <b>Cucumber</b>, <b>Playwright</b> E2E",
      "<b>MCP</b>-powered <b>agentic AI</b> tooling: faster, safer engineering delivery",
    ],
  },
  {
    name: "Meter Data Management System",
    link: "https://esyasoft.com/",
    tag: "Energy Transition Technologies",
    points: [
      "<b>AI analytics</b> dashboards for global energy-transition projects",
      "<b>Next.js</b>, React, <b>TypeScript</b>, Redux; shared UI component library",
      "<b>Node.js</b>, Express, <b>MySQL</b> REST APIs; Docker, <b>AWS</b>, Swagger",
    ],
  },
];

const moreProjects = ["vaibhavmore.in/projects", "https://vaibhavmore.in/projects"];

const skills = [
  [
    "AI &amp; Agentic",
    "<b>LLMs, RAG, MCP, AI Agents, Tool Calling, LangGraph</b>, LangChain, Prompt and Context Engineering, Embeddings, <b>Vector Search</b> (pgvector, Pinecone, Chroma), Evals, Guardrails",
  ],
  [
    "AI Models &amp; Tools",
    "<b>OpenAI, Claude, Cursor, GitHub Copilot, Claude Code</b>, Gemini, DeepSeek, OpenRouter, Hugging Face, Ollama",
  ],
  [
    "Front End",
    "<b>TypeScript, React, Next.js</b>, JavaScript, Vite, Redux Toolkit, Zustand, React Query, React Native, Tailwind CSS, Ant Design, HTML5, CSS3, SCSS",
  ],
  [
    "Back End &amp; APIs",
    "<b>Node.js, Fastify, REST, GraphQL</b>, Express, NestJS, WebSockets, Swagger/OpenAPI, JWT, OAuth",
  ],
  [
    "Data &amp; Messaging",
    "<b>PostgreSQL, MongoDB, Redis</b>, MySQL, SQL Server, Oracle, Elasticsearch, Kafka, RabbitMQ",
  ],
  [
    "Cloud &amp; DevOps",
    "<b>Azure, AWS, GCP, Terraform, Docker, Kubernetes, CI/CD</b>, Feature Flags, EC2, S3, RDS, Lambda, API Gateway, CloudFront, Atlassian Bamboo, GitHub Actions, Nginx",
  ],
  [
    "Testing &amp; Quality",
    "<b>Playwright, Jest</b>, Vitest, Cypress, Cucumber (BDD), Mocha, Supertest, React Testing Library, SonarQube",
  ],
  [
    "Architecture &amp; Leadership",
    "<b>System Design, Microservices</b>, Event-driven, Serverless, Clean Architecture, SOLID, Code Reviews, Mentoring, Agile/Scrum",
  ],
];

const education = [
  ["Bachelor of Engineering", "Savitribai Phule Pune University", "2017 - 2020"],
  ["Diploma in Engineering", "MSBTE, Maharashtra", "2015 - 2017"],
  ["Full Stack Web Development", "Masai School", "2020 - 2021"],
];

const certifications = [
  "Docker, Scalar Academy",
  "Kubernetes on GCP, Qwiklabs",
  "Cloud Architecture, Qwiklabs",
  "DSA, Masai School",
];

const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Vaibhav More - Senior Full Stack &amp; AI Engineer - Resume</title>
    <!-- Generated by scripts/build-resume-html.mjs: edit the script, not this file. -->
    <style>
      /* One family (Inter), five sizes: 27 / 11.5 / 9.8 / 9.2 / 8.6 pt. One spacing scale: 1 / 2 / 4 / 6 mm. */
      :root {
        --ink: #14112a;
        --body: #46415f;
        --muted: #5d5977;
        --rule: #d9d3f2;
        --accent: #5b21b6;
        --violet: #8b5cf6;
        --fuchsia: #d946ef;
        --tint: #f5f3ff;
        --side: 9mm;
      }

      * {
        box-sizing: border-box;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }

      html {
        background: #e8e6f1;
      }

      body {
        margin: 0;
        color: var(--body);
        font: 9.8pt/1.42 "Inter", "Segoe UI", Arial, sans-serif;
      }

      a {
        color: inherit;
        text-decoration: none;
      }

      p,
      h1,
      h2,
      h3,
      ul {
        margin: 0;
      }

      b {
        color: var(--ink);
        font-weight: 700;
      }

      .page {
        display: flex;
        flex-direction: column;
        width: 210mm;
        height: 297mm;
        margin: 0 auto;
        background: #fff;
        overflow: hidden;
      }

      /* ---------- header ---------- */
      /* Not positioned on purpose: positioned boxes paint last, which would put the name last in extracted text. */
      .band {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        column-gap: 8mm;
        padding: 6mm var(--side) 5mm;
        background:
          linear-gradient(90deg, var(--violet), var(--fuchsia)) bottom / 100% 1.1mm no-repeat,
          var(--tint);
      }

      h1 {
        color: var(--ink);
        font-size: 27pt;
        font-weight: 800;
        line-height: 1;
        letter-spacing: -0.03em;
      }

      .headline {
        margin-top: 2mm;
        color: var(--accent);
        font-size: 11.5pt;
        font-weight: 600;
        line-height: 1.3;
      }

      .loc {
        display: flex;
        align-items: center;
        gap: 1.6mm;
        margin-top: 2mm;
        color: var(--muted);
        font-size: 9.2pt;
      }

      .loc svg {
        width: 3mm;
        height: 3mm;
        color: var(--accent);
      }

      .contact {
        display: grid;
        grid-template-columns: auto auto;
        gap: 2mm 7mm;
        margin: 0;
        padding: 0;
        list-style: none;
        font-size: 9.2pt;
      }

      .contact li {
        display: flex;
        align-items: center;
        gap: 2.2mm;
        margin: 0;
        padding: 0;
        color: var(--ink);
        font-weight: 500;
        white-space: nowrap;
      }

      .ic {
        display: grid;
        flex: none;
        place-items: center;
        width: 5mm;
        height: 5mm;
        border-radius: 50%;
        background: var(--accent);
        color: #fff;
      }

      .ic svg {
        width: 2.8mm;
        height: 2.8mm;
      }

      /* ---------- section headings ---------- */
      h2 {
        display: flex;
        align-items: center;
        gap: 2mm;
        margin-bottom: 2mm;
        padding-bottom: 1.2mm;
        border-bottom: 0.8pt solid var(--rule);
        color: var(--ink);
        font-size: 8.6pt;
        font-weight: 800;
        line-height: 1;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      h2::before {
        content: "";
        width: 1.3mm;
        height: 3.8mm;
        border-radius: 1mm;
        background: linear-gradient(180deg, var(--violet), var(--fuchsia));
      }

      .summary {
        margin: 4mm var(--side) 0;
      }

      .summary p {
        line-height: 1.5;
      }

      .summary .core {
        margin-top: 2mm;
        padding: 1.5mm 2.6mm;
        border-left: 1mm solid var(--violet);
        background: var(--tint);
        font-size: 9.2pt;
        line-height: 1.5;
      }

      .core .lb {
        color: var(--accent);
        font-weight: 700;
      }

      .core b {
        color: var(--accent);
      }

      /* ---------- columns: each spreads its blocks to the bottom edge ---------- */
      .cols {
        display: grid;
        flex: 1;
        grid-template-columns: 1fr 64mm;
        grid-template-rows: minmax(0, 1fr);
        column-gap: 6mm;
        min-height: 0;
        margin: 4mm var(--side) 6mm;
      }

      .main,
      .aside {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .main {
        gap: 3mm;
      }

      .aside {
        gap: 2.6mm;
      }

      .main > *,
      .aside > * {
        flex: none;
      }

      .aside {
        padding-left: 6mm;
        border-left: 0.6pt solid var(--rule);
      }

      /* ---------- experience ---------- */
      .role + .role {
        margin-top: 2.6mm;
      }

      .rh {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 2mm;
      }

      .co {
        color: var(--ink);
        font-size: 9.8pt;
        font-weight: 700;
      }

      .rl {
        margin-left: 0.5mm;
        color: var(--accent);
        font-size: 8.8pt;
        font-weight: 600;
      }

      .aka {
        color: var(--muted);
        font-size: 7pt;
        font-weight: 500;
      }

      .rm {
        color: var(--muted);
        font-size: 8.6pt;
        white-space: nowrap;
        font-feature-settings: "tnum";
      }

      ul {
        margin-top: 1mm;
        padding-left: 3.8mm;
      }

      li {
        margin: 0.7mm 0 0;
        padding-left: 0.3mm;
      }

      li::marker {
        color: var(--accent);
      }

      /* ---------- projects ---------- */
      .project + .project {
        margin-top: 2.6mm;
      }

      .pn {
        display: inline-flex;
        align-items: center;
        gap: 1.2mm;
        color: var(--accent);
        font-size: 9.8pt;
        font-weight: 700;
      }

      .pn svg {
        width: 3mm;
        height: 3mm;
      }

      .more {
        margin-top: 2.2mm;
        padding-top: 1.6mm;
        border-top: 0.6pt dashed var(--rule);
        color: var(--muted);
        font-size: 9.2pt;
      }

      .more a {
        display: inline-flex;
        align-items: center;
        gap: 1mm;
        color: var(--accent);
        font-weight: 700;
      }

      .more svg {
        width: 2.8mm;
        height: 2.8mm;
      }

      /* ---------- education: one table so degree, school and years line up in columns ---------- */
      .edu-table {
        display: grid;
        grid-template-columns: auto 1fr auto;
        column-gap: 3mm;
        row-gap: 0.4mm;
        align-items: baseline;
      }

      .edu {
        display: contents;
      }

      .edu h3,
      .group h3 {
        color: var(--ink);
        font-size: 9.2pt;
        font-weight: 700;
        line-height: 1.3;
      }

      .edu h3 {
        line-height: 1.35;
      }

      .edu .muted,
      .certs li {
        font-size: 9.2pt;
        line-height: 1.35;
      }

      .edu .yr {
        text-align: right;
        white-space: nowrap;
        font-feature-settings: "tnum";
      }

      .muted {
        color: var(--muted);
      }

      .certs {
        display: grid;
        grid-template-columns: 1fr 1fr;
        column-gap: 6mm;
        margin-top: 1mm;
      }

      .certs li {
        margin: 0 0 0.2mm;
        white-space: nowrap;
      }

      /* ---------- skills ---------- */
      .group p {
        margin-top: 0.4mm;
        font-size: 8.9pt;
        line-height: 1.4;
      }

      @page {
        size: A4;
        margin: 0;
      }

      @media print {
        html {
          background: #fff;
        }
      }
    </style>
    <script type="module">
      import "@fontsource/inter/400.css";
      import "@fontsource/inter/500.css";
      import "@fontsource/inter/600.css";
      import "@fontsource/inter/700.css";
      import "@fontsource/inter/800.css";
    </script>
  </head>
  <body>
    <div class="page">
      <header class="band">
        <div>
          <h1>Vaibhav More</h1>
          <p class="headline">Senior Full Stack &amp; AI Engineer</p>
          <p class="loc">${glyph("pin")}Pune, Maharashtra, India</p>
        </div>
        <ul class="contact">
${contact
  .map(([name, text, href]) => {
    const label = href ? `<a href="${href}">${text}</a>` : text;
    return `          <li><span class="ic">${glyph(name)}</span>${label}</li>`;
  })
  .join("\n")}
        </ul>
      </header>

      <section class="summary">
        <h2>Professional Summary</h2>
        <p>${summary}</p>
        <p class="core"><span class="lb">Core skills:</span> ${core}</p>
      </section>

      <div class="cols">
        <main class="main" data-fit>
          <section>
            <h2>Work Experience</h2>
${roles
  .map(
    (role) => `            <div class="role">
              <div class="rh">
                <h3 class="co">${role.company} <span class="rl">${role.title}</span></h3>
                <p class="rm">${role.when}</p>
              </div>
              <ul>
${role.points.map((point) => `                <li>${point}</li>`).join("\n")}
              </ul>
            </div>`,
  )
  .join("\n")}
          </section>

          <section>
            <h2>Projects</h2>
${projects
  .map(
    (project) => `            <div class="project">
              <div class="rh"><h3><a class="pn" href="${project.link}">${project.name} ${ARROW}</a></h3><p class="rm">${project.tag}</p></div>
              <ul>
${project.points.map((point) => `                <li>${point}</li>`).join("\n")}
              </ul>
            </div>`,
  )
  .join("\n")}
            <p class="more">More projects and live demos: <a href="${moreProjects[1]}">${moreProjects[0]} ${ARROW}</a></p>
          </section>

          <section>
            <h2>Education &amp; Certifications</h2>
            <div class="edu-table">
${education
  .map(
    ([degree, school, dates]) => `              <div class="edu">
                <h3>${degree}</h3>
                <span class="muted">${school}</span>
                <span class="muted yr">${dates}</span>
              </div>`,
  )
  .join("\n")}
            </div>
            <ul class="certs">
${certifications.map((item) => `              <li>${item}</li>`).join("\n")}
            </ul>
          </section>
        </main>

        <aside class="aside" data-fit>
          <div>
            <h2>Technical Skills</h2>
            <div class="group">
              <h3>${skills[0][0]}</h3>
              <p>${skills[0][1]}</p>
            </div>
          </div>
${skills
  .slice(1)
  .map(
    ([title, text]) => `          <div class="group">
            <h3>${title}</h3>
            <p>${text}</p>
          </div>`,
  )
  .join("\n")}
        </aside>
      </div>
    </div>
  </body>
</html>
`;

mkdirSync("resume", { recursive: true });
writeFileSync("resume/VaibhavMore_Resume.html", html);
console.log("Wrote resume/VaibhavMore_Resume.html");
