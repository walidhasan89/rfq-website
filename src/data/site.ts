export const site = {
  name: 'RFQ AutoPilot',
  legalName: 'Inoviqa LLC',
  url: 'https://rfqautopilot.com',
  description:
    'RFQ software that turns Gmail and Outlook quote requests into branded PDFs. Detect RFQs, extract line items, and reply faster on the free Chrome plan.',
  supportEmail: 'support@rfqautopilot.com',
  privacyEmail: 'support@rfqautopilot.com',
  legalEmail: 'support@rfqautopilot.com',
  chromeStoreUrl:
    'https://chromewebstore.google.com/detail/rfq-autopilot/akeilceddenpdgocpcmoiemfhpaofebl',
  companyUrl: 'https://inoviqa.com',
  founderUrl: 'https://walidhasan.com',
  social: {
    facebook: 'https://www.facebook.com/Inoviqa/',
    linkedin: 'https://www.linkedin.com/company/74756375/',
    instagram: 'https://www.instagram.com/inoviqa',
    behance: 'https://www.behance.net/walid_hasan',
    dribbble: 'https://dribbble.com/inoviqa',
  },
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'RFQ Software', href: '/rfq-software' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Features', href: '/#features' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export type PricingFeature = {
  text: string;
  emphasized?: boolean;
};

export type PricingPlan = {
  id: 'free' | 'solo' | 'pro';
  name: string;
  monthly: number;
  yearly: number;
  description: string;
  popular?: boolean;
  features: PricingFeature[];
};

export const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    monthly: 0,
    yearly: 0,
    description: 'Explore the core RFQ-to-quote workflow before upgrading.',
    features: [
      { text: 'Up to 30 RFQ captures per month' },
      { text: '10 AI credits' },
      { text: 'Basic email and attachment extraction' },
      { text: 'Standard quote builder' },
      { text: 'Standard PDF quotation export' },
      { text: 'Chrome extension access' },
    ],
  },
  {
    id: 'solo',
    name: 'Solo',
    monthly: 14.99,
    yearly: 149,
    description: 'For individual salespeople and small quotation teams.',
    features: [
      { text: 'Up to 300 RFQ captures per month', emphasized: true },
      { text: '100 AI credits' },
      { text: 'Up to 200 PDF exports' },
      { text: 'Company branding and colors' },
      { text: 'Custom quote and email templates' },
      { text: 'Email and chat support' },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthly: 29.99,
    yearly: 299,
    popular: true,
    description: 'For growing suppliers, distributors, and high-volume quote workflows.',
    features: [
      { text: 'Unlimited RFQ captures', emphasized: true },
      { text: '300 AI credits' },
      { text: 'Unlimited PDF exports', emphasized: true },
      { text: 'Unlimited reusable templates' },
      { text: 'Advanced branding controls' },
      { text: 'Priority support' },
    ],
  },
];

export type SeoLandingPage = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  audience: string;
  problem: string;
  outcome: string;
  benefits: string[];
  workflow: { title: string; description: string }[];
  faq: { question: string; answer: string }[];
  related: string[];
};

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: 'quotation-builder',
    title: 'Professional Quotation Builder for B2B Suppliers',
    metaTitle: 'B2B Quotation Builder & Branded PDF Export | RFQ AutoPilot',
    description:
      'Build professional B2B quotations with company branding, line items, commercial terms, PDF export, and reusable email templates.',
    eyebrow: 'Quotation Builder',
    audience: 'suppliers and sales teams that need consistent branded quotations',
    problem:
      'Quotation files created manually in Word, spreadsheets, or copied PDFs often have inconsistent layouts, missing terms, outdated company information, and slow revision cycles.',
    outcome:
      'RFQ AutoPilot provides a repeatable quote-building workflow with configurable company details, brand colors, line items, commercial terms, totals, PDF export, and response email preparation.',
    benefits: [
      'Create consistent quotation layouts',
      'Apply your own business color and branding',
      'Organize line items and commercial terms clearly',
      'Generate client-ready PDF quotations',
      'Reuse quote and email templates',
      'Reduce document formatting time',
    ],
    workflow: [
      { title: 'Set company details', description: 'Add the information and branding that should appear on quotations.' },
      { title: 'Add RFQ line items', description: 'Review requested products, quantities, units, and descriptions.' },
      { title: 'Complete commercial terms', description: 'Add price, lead time, validity, payment, delivery, and notes.' },
      { title: 'Generate the PDF', description: 'Preview and export the final quotation in a professional format.' },
    ],
    faq: [
      { question: 'Can I use my own brand color?', answer: 'Yes. The quotation workflow supports business branding controls so the exported PDF can better match your company identity.' },
      { question: 'Can I edit line items before export?', answer: 'Yes. Extracted and entered information should be reviewed and edited before the quotation is finalized.' },
      { question: 'Does it generate a PDF?', answer: 'Yes. Professional PDF quotation generation is a core part of the workflow.' },
    ],
    related: ['rfq-software-for-distributors', 'rfq-software-for-manufacturers', 'outlook-rfq-workflow'],
  },
  {
    slug: 'rfq-software-for-distributors',
    title: 'RFQ Software for Distributors and Wholesalers',
    metaTitle: 'RFQ Software for Distributors and Wholesalers | RFQ AutoPilot',
    description:
      'Help distribution sales teams process incoming RFQs, prepare accurate quotations, create branded PDFs, and reply faster.',
    eyebrow: 'For Distributors',
    audience: 'industrial distributors, wholesalers, parts suppliers, and equipment sellers',
    problem:
      'Distribution RFQs may contain many line items, manufacturer references, part numbers, quantities, requested delivery dates, and special buyer conditions. Re-entering all of this data slows the sales desk and increases the risk of omissions.',
    outcome:
      'RFQ AutoPilot helps distribution teams move from buyer request to structured quotation using a consistent browser-based workflow. The team can review requirements, enter pricing, apply commercial terms, and export a branded PDF.',
    benefits: [
      'Handle multi-line RFQs more consistently',
      'Reduce manual re-entry from buyer emails and files',
      'Standardize quotation terms and document branding',
      'Support inside sales and remote sales teams',
      'Prepare professional quote responses faster',
      'Start without a long ERP implementation',
    ],
    workflow: [
      { title: 'Capture the distributor RFQ', description: 'Review the buyer request, part details, quantities, and attachments.' },
      { title: 'Confirm availability and pricing', description: 'Add the commercial information your buyer needs.' },
      { title: 'Create a branded quotation', description: 'Use consistent company details, terms, and PDF formatting.' },
      { title: 'Reply to the buyer', description: 'Prepare a professional response with the final quotation attached.' },
    ],
    faq: [
      { question: 'Is this a distributor ERP?', answer: 'No. RFQ AutoPilot is a focused Chrome extension for the RFQ-to-quote workflow. It can complement existing email, CRM, inventory, and ERP systems.' },
      { question: 'Can it handle part numbers and line items?', answer: 'The quote workflow is designed around structured RFQ line items, including descriptions, quantities, and other relevant details.' },
      { question: 'Can multiple salespeople use it?', answer: 'Plan and account capabilities should be selected based on your team size and workflow. Contact support for current team options.' },
    ],
    related: ['rfq-software-for-manufacturers', 'quotation-builder', 'outlook-rfq-workflow'],
  },
  {
    slug: 'rfq-software-for-manufacturers',
    title: 'RFQ Software for Manufacturers and Industrial Sales Teams',
    metaTitle: 'RFQ Software for Manufacturers | RFQ AutoPilot',
    description:
      'Streamline manufacturing RFQ review, quote preparation, commercial terms, branded PDF export, and buyer response workflows.',
    eyebrow: 'For Manufacturers',
    audience: 'manufacturers, contract manufacturers, fabricators, and industrial sales teams',
    problem:
      'Manufacturing RFQs can include drawings, specifications, materials, quantities, tolerances, delivery expectations, and commercial conditions. Information is often spread across multiple files and email messages.',
    outcome:
      'RFQ AutoPilot helps sales teams organize the commercial side of the response. Users can review RFQ information, prepare line items and terms, generate a consistent quotation PDF, and reply from their normal browser workflow.',
    benefits: [
      'Create a repeatable RFQ review process',
      'Reduce scattered information across emails and files',
      'Keep quotation formatting consistent',
      'Present lead time, validity, payment, and delivery terms clearly',
      'Generate professional branded PDF quotations',
      'Improve response speed while retaining human review',
    ],
    workflow: [
      { title: 'Review technical and commercial requirements', description: 'Gather the buyer request and supporting files.' },
      { title: 'Confirm quote inputs', description: 'Coordinate pricing, quantity, lead time, and commercial conditions.' },
      { title: 'Build the formal quotation', description: 'Create structured line items and consistent terms.' },
      { title: 'Export and respond', description: 'Generate the PDF and prepare the buyer response.' },
    ],
    faq: [
      { question: 'Does RFQ AutoPilot calculate manufacturing costs?', answer: 'It is focused on RFQ interpretation and quotation workflow. Your team remains responsible for engineering review, costing, pricing approval, and technical feasibility.' },
      { question: 'Can it process drawings?', answer: 'The extension should not replace engineering review. Supporting documents can be part of the RFQ workflow, but technical drawings and specifications must be verified by qualified staff.' },
      { question: 'Is human approval required?', answer: 'Yes. Every quotation should be reviewed for technical accuracy, pricing, terms, and buyer requirements before sending.' },
    ],
    related: ['rfq-software-for-distributors', 'quotation-builder', 'outlook-rfq-workflow'],
  },
  {
    slug: 'outlook-rfq-workflow',
    title: 'Outlook RFQ Workflow for Supplier Quotation Teams',
    metaTitle: 'Outlook RFQ Workflow for Suppliers | RFQ AutoPilot',
    description:
      'Organize incoming RFQ information, prepare branded quotations, and improve buyer response consistency for Outlook-based sales teams.',
    eyebrow: 'Outlook RFQ Workflow',
    audience: 'suppliers and B2B sales teams that receive RFQs through Outlook',
    problem:
      'Outlook-based quotation teams often depend on forwarded email chains, local spreadsheets, shared folders, and manually edited Word or PDF templates.',
    outcome:
      'RFQ AutoPilot provides a browser-based RFQ-to-quote workflow that can support Outlook-centered teams by structuring the request, preparing the quotation, and generating professional response documents.',
    benefits: [
      'Standardize how RFQ information is reviewed',
      'Reduce dependence on copied Word and spreadsheet templates',
      'Generate consistent branded quotation PDFs',
      'Prepare response content faster',
      'Keep technical and commercial review with your team',
      'Use a focused extension instead of replacing your mail platform',
    ],
    workflow: [
      { title: 'Open the Outlook RFQ', description: 'Review the buyer request and all supporting files.' },
      { title: 'Capture the quote requirements', description: 'Structure the important commercial information.' },
      { title: 'Prepare the quotation', description: 'Add pricing, terms, validity, lead time, and branding.' },
      { title: 'Export and respond', description: 'Generate the PDF and use the prepared response in Outlook.' },
    ],
    faq: [
      { question: 'Is RFQ AutoPilot an Outlook add-in?', answer: 'RFQ AutoPilot is a Chrome extension. It is designed to support browser-based Outlook and related RFQ workflows rather than act as a native desktop Outlook add-in.' },
      { question: 'Can I use the PDF outside Outlook?', answer: 'Yes. The generated quotation PDF can be used in your normal buyer communication workflow.' },
      { question: 'Does it replace our quotation approval process?', answer: 'No. Internal pricing, technical, credit, and management approvals should remain part of your company process.' },
    ],
    related: ['quotation-builder', 'rfq-software-for-manufacturers', 'rfq-software-for-distributors'],
  },
];
