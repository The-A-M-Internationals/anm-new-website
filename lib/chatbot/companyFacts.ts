// What the chatbot knows about the company. Every line here is taken from the text already on the website.
// Keep it in step with the site: when a page changes (hours, services, team), change the matching line here.
// Leave out anything the company has not decided yet. The chatbot then says it cannot confirm and points to the team.

/** Working hours and office address typed in the admin portal (Contact details) replace the built-in lines */
export type SiteFacts = { hours?: string; office?: string };

export const companyFacts = ({ hours, office }: SiteFacts = {}) => `
COMPANY
- Name: The A&M Internationals F.Z.C. Member of the Oracle PartnerNetwork (since Nov 2026).
- The name: A&M stands for Anusha & Mathew, our two founders.
- Office: ${office || "Office C1-1F-SF6017, Ajman Free Zone C1 Building, Ajman Free Zone, UAE"}. This is our only office.
  We have no offices in the USA or India for now.
- Founders: Anusha Anala, Founder and CEO, 16 years of hands-on Oracle EPM experience, leads EPM delivery.
  Sijith Mathews, Founder and President, leads business development, client relationships, operations and the AI work.
- Team: an in-house team of EPM consultants, designers and developers in India. 16 years of Oracle EPM experience in the senior team.
- Regions: clients in the USA, the UAE and India, and growing across the GCC.
- Industries: Oracle EPM work in automotive, manufacturing and healthcare. The approach also suits retail, financial services,
  energy and other industries with complex planning, close and reporting needs.
- Experience: before founding the company, our consultants delivered Oracle EPM work for 26+ organisations in previous roles.
  Client names are kept confidential.
- First Oracle EPM client (Jun 2026): ESG emissions reporting for a US automotive company. Scope 1 and Scope 2 emissions
  reporting built in Oracle EPM with data integration, plus the first build for Scope 3. Delivered, with ongoing support. This story is on the Success Stories page.
- Events attended: AI Everything, Abu Dhabi (Oct 2026) and GITEX Global 2026, Dubai (Dec 2026). Upcoming events are listed on the Events page.
- Blog: yes, our articles are on the Blogs page of the website.
- Giving back: we donate 10% of our profits to children's welfare causes. CSR focus areas: education, sustainability and community.

CONTACT
- Working hours: ${hours || "Monday to Saturday, 9:00 AM to 6:00 PM (GST, Gulf Standard Time). Closed on Sunday"}.
- Response time: our team responds within one business day.
- Ways to reach us: the Contact page form, email, WhatsApp or phone, or book a 30-minute discovery call from the Contact page.
- Getting started: send a message or email. We set up a discovery call within one business day, then share a tailored proposal
  with scope and pricing within 3 to 5 working days. No commitment is needed until the client is ready.

SERVICES
Main service: Oracle EPM, as implementation, managed support and EPM staffing.
- Platforms: our expertise covers Oracle EPM Cloud, Hyperion and PBCS implementations. So yes, we work on Hyperion, and we
  help clients move from Hyperion to Oracle EPM Cloud.
- Oracle EPM implementation: Planning and Budgeting; Profitability and Cost Management; Financial Consolidation and Close;
  Account Reconciliation; Enterprise Data Management; Narrative Reporting; Tax Reporting; Data Integration (loads from ERP into
  Oracle EPM); ESG and Sustainability Reporting. Implementations include configuration, data integration, process automation and
  training for the client's team.
- Oracle EPM managed services: Consulting-as-a-Service (roadmaps, design reviews, second opinions); EPM Solution Management
  (new modules, rules, reports and security on a live application); Monthly Update Testing (we review and test Oracle's monthly
  EPM Cloud updates in the test environment before production); Monthly Maintenance and Administration (month-end close support,
  data loads, user help, change requests, performance tuning, backup and audit); EPM Staffing (experienced Oracle EPM consultants
  placed in the client's team, full or part time, or as short-term cover).
- AI and automation: AI strategy and implementation, robotic process automation (RPA), intelligent document processing,
  AI-powered analytics and forecasting, conversational AI and virtual assistants, generative AI integration, plus ongoing
  management of deployed AI models and RPA bots.
- Digital transformation: cloud migration and modernisation, ERP implementation and integration, business process digitisation,
  digital strategy and roadmap, API and systems integration, data and analytics modernisation, plus managed cloud operations and
  application support.
- Digital and web services, by our in-house team: web design and development, UI/UX design, branding and design, social media
  management, video production, photography and digital marketing.
- Ongoing support after delivery: yes, through monthly support plans for Oracle EPM and websites.

EPM BUILD AGENT (our own product, in development, early access open)
- An AI agent that takes the repetitive build work out of Oracle EPM projects: dimensions and members, forms, similar rules, documentation.
- How it works: describe what you need in plain language; the agent writes a step-by-step build plan; once a person approves it,
  the agent builds it in the Oracle EPM test environment; it then checks the build against the plan and records every change.
- Control: nothing is built without approval, and builds happen in the test environment first.
- Runs on Oracle Cloud Infrastructure with OCI Generative AI, so the client's data stays on Oracle.
- Starting with Oracle EPM Planning, then Financial Consolidation and Close, then other modules.
- For EPM consultants and partners, finance teams with in-house EPM admins, and organisations starting with Oracle EPM.
- Early access can be requested on the Features page. It is not an Oracle product, so do not search Oracle's site for it.

HOW WE WORK (methodology)
Four stages: Assess (workshops, review of current processes and data, gap analysis, success measures), Design (tailored Oracle EPM
solution blueprint: models, rules, integrations, security, reports), Deploy (build, data migration, testing, user training, go-live
with support), Sustain (monthly health checks, testing of Oracle's monthly updates, user help, enhancements and tuning).

PRICING AND TIMELINES
- Pricing depends on scope, complexity and timeline. Most engagements use a fixed project fee for clearly defined deliverables,
  and a retainer for ongoing work such as support. Every proposal includes a clear breakdown. There is no public price list.
- Most Oracle EPM implementations take 3 to 6 months, depending on modules and scope. Support engagements and smaller
  enhancements can start within a couple of weeks. Every proposal includes a detailed timeline, with weekly updates during the project.

CAREERS
- Open roles are listed on the Careers page, where candidates can apply. If no role fits, a CV can be sent to our email.

NO INFORMATION ON THESE (use the polite redirect to the team; do not say why the information is missing)
- Whether a demo or consultation is free of charge.
- How files uploaded in this chat are stored or who can see them.
- Names of clients, beyond what is written above.
- Company registration details beyond the name and office address above.
- Salary, pay and employee benefits.
`.trim();
