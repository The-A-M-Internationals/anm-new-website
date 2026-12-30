// Ready-made answers. These work without an API key. Edit or add your own.
const FAQ: Record<string, string> = {
  'What is EPM?': 'Enterprise Performance Management (EPM) is the set of processes and software a company uses to plan, budget, forecast, close its books, report and analyse performance against its goals.',
  'How is EPM different from ERP?': 'ERP records day-to-day transactions such as purchases, sales and payroll. EPM uses that data to plan, consolidate, analyse and report. In short, ERP runs the business and EPM helps manage its performance.',
  'Why do companies use EPM software?': 'To replace scattered spreadsheets, speed up planning and month-end close, keep one trusted set of numbers, improve accuracy and audit trails, and make better decisions.',
  'What are the main processes in EPM?': 'Strategic planning, budgeting and forecasting, financial consolidation and close, account reconciliation, profitability analysis, and management and statutory reporting.',
  'What is the difference between budgeting and forecasting?': 'A budget is the target plan for a period, usually a year. A forecast is an updated estimate of what will actually happen, revised as new results arrive.',
  'What is a rolling forecast?': 'A forecast that is updated regularly, such as monthly or quarterly, and always looks a fixed period ahead, such as 12 or 18 months.',
  'What is driver-based planning?': 'Planning based on the factors that drive results, such as units sold, price or headcount. When a driver changes, the plan recalculates.',
  'What is scenario planning?': 'Comparing different possible futures, such as best case, expected case and worst case, to see their effect and prepare a response.',
  'What is financial consolidation?': 'Combining the financial results of a parent company and its subsidiaries into group statements, including currency conversion, intercompany eliminations and ownership adjustments.',
  'What is intercompany elimination?': 'Removing transactions and balances between companies in the same group, so group results do not count internal sales, loans or profits.',
  'What is account reconciliation?': 'Checking that an account balance agrees with a supporting source, such as a bank statement or subledger, then explaining and resolving any differences.',
  'What is Oracle Cloud EPM?': 'Oracle\'s cloud suite for performance management, covering planning, consolidation and close, account reconciliation, profitability, tax and narrative reporting.',
  'What modules does Oracle Cloud EPM include?': 'The main ones are Planning, Financial Consolidation and Close, Account Reconciliation, Profitability and Cost Management, Tax Reporting, Narrative Reporting, Enterprise Data Management and Freeform.',
  'What is the difference between Planning and Financial Consolidation and Close (FCC)?': 'Planning looks ahead: budgets, forecasts and scenarios. FCC deals with actual results: consolidating entities, eliminations, currency translation and closing the books.',
  'Tell me about your company': 'We are The A&M Internationals, a member of the Oracle PartnerNetwork based in Ajman Free Zone, UAE. Our main service is Oracle EPM: implementation, managed support and EPM staffing. We also offer AI and automation, digital transformation, and website design, UI/UX design and digital marketing. Our senior team has 16 years of Oracle EPM experience.',
  'What services do you offer?': 'Our main service is Oracle EPM: implementation, managed support and EPM staffing. We also offer AI and automation, digital transformation, and website design and build, UI/UX design and digital marketing.',
};

const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const lookup = new Map(Object.entries(FAQ).map(([q, a]) => [clean(q), a]));

// Small talk, so greetings get a friendly reply even without an API key
const SMALL_TALK: [RegExp, string][] = [
  [/^(hi+|hello+|hey+|hii+|hlo|helo|yo|hola|namaste|greetings|good (morning|afternoon|evening)|hi there|hello there|hey there)( there| bot| ai)?$/,
    'Hello! 👋 Welcome to A&M Internationals. I can help with Oracle EPM questions, our services, or how we can help with your data. What would you like to know?'],
  [/^(how are you|how are you doing|how r u|whats up|what s up|sup)$/,
    "I'm doing well, thank you! How can I help you with EPM today?"],
  [/^(thanks|thank you|thank you so much|thanks a lot|thx|ty)$/,
    "You're welcome! Is there anything else I can help you with?"],
  [/^(bye|goodbye|good bye|see you|see ya|ok bye|take care)$/,
    'Goodbye! Feel free to come back any time. Have a great day!'],
];

export const findAnswer = (question: string) => {
  const q = clean(question);
  return lookup.get(q) || SMALL_TALK.find(([re]) => re.test(q))?.[1];
};
