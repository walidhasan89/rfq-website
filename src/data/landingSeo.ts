import { keywordSeoPages } from './keywordLandings';
import { pricingPlans, site } from './site';

export type LandingFaq = {
  question: string;
  answer: string;
};

export type LandingSeo = {
  slug: string;
  name: string;
  title: string;
  description: string;
  category: string;
  audience: string;
  features: string[];
  keywords: string[];
  faq: LandingFaq[];
};

const baseUrl = site.url.replace(/\/$/, '');

export const landingSeoPages: LandingSeo[] = [
  ...keywordSeoPages,
  {
    slug: 'rfq-automation-software',
    name: 'RFQ Automation Software',
    title: 'RFQ Automation Software for Gmail & Outlook | RFQ AutoPilot',
    description:
      'RFQ automation software for Gmail and Outlook. Detect quote requests, extract attachment data, and draft a branded PDF you review before sending.',
    category: 'RFQ automation software',
    audience: 'Suppliers, distributors, manufacturers, wholesalers, and B2B sales teams',
    features: [
      'Automatic RFQ email detection',
      'RFQ attachment and PDF data extraction',
      'Branded quotation builder',
      'Professional PDF quote export',
      'Gmail and Outlook workflow support',
      'Human review before every response',
    ],
    keywords: ['rfq automation', 'rfq automation software', 'automate rfq', 'quote automation', 'inbox automation'],
        faq: [
      {
        question: 'What is RFQ automation software?',
        answer:
          'RFQ automation software helps teams identify incoming quote requests, organize RFQ details, prepare quotations, and respond faster with less manual copying.',
      },
      {
        question: 'How does RFQ AutoPilot detect RFQ emails automatically?',
        answer:
          'RFQ AutoPilot reviews email context, request language, and attachment signals to help surface messages that look like requests for quotation.',
      },
      {
        question: 'What types of documents can RFQ AutoPilot extract data from?',
        answer:
          'The workflow is built for RFQ emails and common attachments such as PDFs, spreadsheets, documents, and scanned files that need human review before quoting.',
      },
      {
        question: 'Does RFQ AutoPilot work with Gmail and Outlook?',
        answer:
          'Yes. RFQ AutoPilot is designed around Gmail and Outlook-oriented browser workflows so sales teams can process RFQs close to the inbox.',
      },
      {
        question: 'Is RFQ AutoPilot free to use?',
        answer:
          'Yes, RFQ AutoPilot offers a permanent free plan that includes 30 RFQs per month, 10 AI credits for quotation generation, basic email detection, standard templates, and access to the analytics dashboard. No credit card is required to start. For higher volumes, custom templates, and priority support, paid plans start at $14.99/month.',
      },
      {
        question: 'How is RFQ AutoPilot different from CRM tools like Salesforce or HubSpot?',
        answer:
          'CRM tools are designed for managing customer relationships, sales pipelines, and contact databases. They are not built to detect RFQ emails, extract data from procurement PDFs, or generate quotation responses. RFQ AutoPilot is purpose-built for the RFQ-to-quote workflow. It complements your CRM — extracted RFQ data and generated quotes can be exported in CSV and Excel formats for import into your CRM.',
      },
      {
        question: 'How fast can I respond to an RFQ using RFQ AutoPilot?',
        answer:
          'Extraction and quotation drafting happen automatically, so the time your team spends per RFQ goes into reviewing prices and customizing the quote rather than typing data. How long that takes depends on the complexity of the RFQ.',
      },
      {
        question: 'Is my email data secure with RFQ AutoPilot?',
        answer:
          'Absolutely. RFQ AutoPilot encrypts all data in transit using TLS 1.3 and at rest using AES-256 encryption. Your email content is processed in real time and is never stored permanently on our servers. Data is shared only with the providers that operate the service. You retain control of your information at all times.',
      },
      {
        question: 'Can I use RFQ AutoPilot with my team?',
        answer:
          'Yes. The Pro plan supports multi-account access, allowing your entire sales or quotation team to use RFQ AutoPilot from their individual Gmail or Outlook accounts. Team analytics, shared templates, and centralized reporting are included. For enterprise teams with 10+ users, contact our sales team for custom pricing and onboarding.',
      },
      {
        question: 'What industries does RFQ AutoPilot support?',
        answer:
          'RFQ AutoPilot is industry-agnostic and works for any business that receives Requests for Quotation via email. Our most active users include manufacturers (CNC machining, injection molding, metal fabrication, electronics), exporters (agricultural commodities, textiles, chemicals), distributors (industrial supplies, fasteners, electrical components), construction firms, engineering consultancies, and B2B SaaS sales teams handling enterprise procurement requests.',
      },
      {
        question: 'Do I need to install any desktop software?',
        answer:
          'No. RFQ AutoPilot is a lightweight Chrome Extension. Simply install it from the Chrome Web Store, connect your Gmail or Outlook account, and you\'re ready to go. There is no desktop application, no server installation, and no IT support required.',
      },
      {
        question: 'Can RFQ AutoPilot handle RFQs in different languages?',
        answer:
          'Yes. RFQ AutoPilot\'s detection and extraction engines support multiple languages including English, Spanish, French, German, Portuguese, Chinese, Arabic, and Hindi. AI quotation generation currently supports English with more languages being added based on user demand.',
      },
    ],
  },
  {
    slug: 'rfq-email-management-tool',
    name: 'RFQ Email Management Tool',
    title: 'RFQ Email Management Tool for Sales Teams | RFQ AutoPilot',
    description:
      'Manage RFQ emails with automatic detection, inbox organization, attachment extraction, quote drafting, and faster Gmail or Outlook responses.',
    category: 'RFQ email management',
    audience: 'Sales teams that receive quote requests through shared inboxes, Gmail, or Outlook',
    features: [
      'RFQ inbox detection and prioritization',
      'Email and attachment data extraction',
      'RFQ dashboard workflow',
      'Quote reply preparation',
      'Team-friendly RFQ organization',
      'CRM and ERP export-ready data',
    ],
    keywords: ['rfq email', 'email management', 'gmail rfq', 'outlook rfq', 'shared inbox'],
        faq: [
      {
        question: 'What is an RFQ email management tool?',
        answer:
          'An RFQ email management tool helps teams find, organize, extract, and respond to request-for-quote emails without losing opportunities in a busy inbox.',
      },
      {
        question: 'How is RFQ AutoPilot different from Gmail filters or Outlook rules?',
        answer:
          'Basic rules rely on simple matching. RFQ AutoPilot is built around the wider RFQ workflow, including detection, extraction, quote preparation, and response support.',
      },
      {
        question: 'Can RFQ AutoPilot parse and extract data from PDF attachments?',
        answer:
          'Yes. RFQ AutoPilot supports RFQ attachment workflows and helps structure extracted information for review before the quote is finalized.',
      },
      {
        question: 'How quickly can I get started?',
        answer:
          'Most users can install the browser extension quickly and begin testing the RFQ-to-quote workflow without a long implementation project.',
      },
      {
        question: 'How does the RFQ dashboard work inside Gmail and Outlook?',
        answer:
          'When you install the RFQ AutoPilot Chrome Extension, a sidebar panel is added to your Gmail or Outlook web interface. This panel contains your RFQ dashboard — a sortable, filterable list of all detected RFQ emails with key information at a glance: sender, subject, deadline, status, and priority. You can click into any RFQ to see extracted data, update status, assign to a team member, or generate a quote reply. The dashboard includes pipeline view, analytics charts, and search functionality — all within your existing email tab.',
      },
      {
        question: 'Can my whole sales team use RFQ AutoPilot together?',
        answer:
          'Yes. On the Pro plan, you can connect multiple Gmail and Outlook accounts to a shared RFQ AutoPilot environment. Team features include: shared RFQ pipeline visibility, RFQ assignment and ownership, shared quotation templates, team analytics and performance reporting, and collaborative notes on individual RFQs. For teams of 10+ users, enterprise plans with custom onboarding are available through our sales team.',
      },
      {
        question: 'What happens if RFQ AutoPilot misclassifies an email?',
        answer:
          'If RFQ AutoPilot labels a non-RFQ email as an RFQ (false positive), you can dismiss it with one click. If it misses a genuine RFQ (false negative), you can manually tag it. Both actions feed back into the AI learning system, improving detection over time as it learns your email patterns.',
      },
      {
        question: 'Can I export extracted RFQ data to my CRM or ERP?',
        answer:
          'Absolutely. RFQ AutoPilot supports one-click data export to CSV and Excel formats, which can be imported into your CRM, ERP, or spreadsheet tools.',
      },
      {
        question: 'What industries benefit most from RFQ email management?',
        answer:
          'Any industry where businesses receive Requests for Quotation via email benefits from RFQ email management automation. The most active industries include manufacturing (CNC machining, sheet metal fabrication, injection molding, electronics assembly), international trade and export (agricultural commodities, textiles, chemicals, raw materials), wholesale distribution (industrial supplies, fasteners, electrical components), construction and engineering (building materials, MEP contractors), and B2B technology (enterprise software, IT procurement, SaaS licensing). If your revenue depends on responding to emailed pricing requests, RFQ AutoPilot is built for you.',
      },
      {
        question: 'Does RFQ AutoPilot work with non-English languages?',
        answer:
          'Yes. RFQ AutoPilot\'s detection and extraction engines support multiple languages including English, Spanish, French, German, Portuguese, Chinese (Simplified and Traditional), Arabic, Hindi, Japanese, Korean, Italian, Dutch, Turkish, and Russian. The AI model is trained on procurement language patterns across these languages, enabling accurate detection regardless of the language used by the buyer. AI-generated quotation replies are currently available in English, with additional language support being rolled out based on user demand.',
      },
      {
        question: 'Does RFQ AutoPilot work with shared team inboxes?',
        answer:
          'Yes. RFQ AutoPilot works with shared Gmail accounts (via Google Groups or delegated access), shared Outlook mailboxes (Microsoft 365 shared mailboxes), and alias-based inboxes. This is especially useful for teams that receive RFQs through addresses like sales@, quotes@, or procurement@. All RFQs arriving in the shared inbox are detected and visible to authorized team members.',
      },
      {
        question: 'Does RFQ AutoPilot store or read my email content?',
        answer:
          'RFQ AutoPilot processes your email content in real time to detect RFQs and extract data. However, your email content is never permanently stored on our servers. All processing happens through encrypted channels (TLS 1.3 in transit, AES-256 at rest for temporary cache). We never share, sell, or provide access to your email data to any third party.',
      },
    ],
  },
  {
    slug: 'rfq-software-for-manufacturers',
    name: 'RFQ Software for Manufacturers',
    title: 'RFQ Software for Manufacturers | RFQ AutoPilot',
    description:
      'Help manufacturers process RFQ emails, review technical attachments, prepare commercial terms, and generate branded quotation responses faster.',
    category: 'Manufacturing RFQ software',
    audience: 'Manufacturers, job shops, fabricators, and industrial sales teams',
    features: [
      'Manufacturing RFQ intake workflow',
      'PDF, drawing, and BOM review support',
      'Part number and specification extraction',
      'Commercial term preparation',
      'Branded PDF quotation export',
      'Human technical review controls',
    ],
    keywords: ['manufacturer rfq', 'manufacturing quote', 'bom rfq', 'technical drawing', 'industrial sales'],
        faq: [
      {
        question: 'What is RFQ software for manufacturers?',
        answer:
          'It is software that helps manufacturing sales teams organize RFQ information, review attachments, prepare quote inputs, and respond with consistent quotations.',
      },
      {
        question: 'How does RFQ AutoPilot extract data from manufacturing PDFs and technical drawings?',
        answer:
          'RFQ AutoPilot helps identify useful text and RFQ details from attachments, then presents the information for human review before quotation work continues.',
      },
      {
        question: 'Can RFQ AutoPilot parse multi-level Bills of Material (BOMs)?',
        answer:
          'It is designed to support structured RFQ and BOM-style data review, but manufacturing teams should verify every part, quantity, and specification.',
      },
      {
        question: 'Does RFQ AutoPilot support ITAR-controlled or classified manufacturing RFQs?',
        answer:
          'Sensitive, controlled, or classified RFQs should only be processed according to your company security and compliance requirements.',
      },
      {
        question: 'How does RFQ AutoPilot handle quality certification requirements in RFQs?',
        answer:
          'RFQ AutoPilot\'s extraction engine detects quality certification and compliance requirements mentioned in RFQ emails and attached documents. It recognizes references to ISO 9001 , AS9100 (aerospace), IATF 16949 (automotive), NADCAP, ISO 13485, RoHS/REACH, DFARS/ITAR, and First Article Inspection requirements. Detected certifications are flagged in the extraction preview so your quality team can verify compliance before quoting.',
      },
      {
        question: 'Is RFQ AutoPilot suitable for small job shops with only 1–2 people handling quotes?',
        answer:
          'Absolutely. RFQ AutoPilot is ideal RFQ software for small businesses and owner-operators. The free plan supports 30 RFQs per month, covering most small shops. The Solo plan at $14.99/month handles 300 RFQs — more than enough for shops processing 50–60 per week. Extraction and quotation drafting are handled for you, so your time goes into confirming prices and sending the reply. See resources for small and medium manufacturers from NIST MEP.',
      },
      {
        question: 'How is RFQ AutoPilot different from dedicated quoting software like Paperless Parts or Quoter?',
        answer:
          'Dedicated quoting platforms focus on cost estimation and pricing — they help you calculate machining times, material costs, and labor hours. They do not typically handle RFQ email detection, email-based data extraction, or inbox management. RFQ AutoPilot is an AI RFQ generator that focuses on the front end: detecting RFQ emails, extracting data from attachments, and organizing your pipeline. It feeds clean data into your quoting process — many manufacturers use both tools in combination.',
      },
      {
        question: 'Can RFQ AutoPilot handle RFQs for different manufacturing processes (CNC, sheet metal, injection molding, etc.)?',
        answer:
          'Yes. RFQ AutoPilot\'s extraction engine and quote templates support all major manufacturing process types: CNC machining, sheet metal fabrication, injection molding, die casting, 3D printing, electronics assembly (PCB/PCBA), cable and harness assembly, welding, surface treatment, and general mechanical assembly. It\'s also ideal for distributors and export companies managing high-volume RFQ workflows.',
      },
      {
        question: 'How does RFQ AutoPilot handle regulated or sensitive manufacturing documents?',
        answer:
          'RFQ AutoPilot is a business tool for RFQ and quotation workflows, with AES-256 encryption at rest and TLS 1.3 in transit. For controlled, export-restricted, or classified documents, contact us before processing so we can discuss your requirements. RFQ AutoPilot never stores email content permanently and never shares data with third parties.',
      },
      {
        question: 'Can my entire quoting team use RFQ AutoPilot?',
        answer:
          'Yes. The Pro plan supports multi-user access, allowing your entire quoting team to connect their individual Gmail or Outlook accounts to a shared RFQ AutoPilot environment. Team features include shared RFQ pipeline visibility, RFQ assignment to specific estimators, shared quotation templates for consistent branding, team performance analytics, and collaborative notes on individual RFQs.',
      },
      {
        question: 'How long does it take to set up RFQ AutoPilot for a manufacturing team?',
        answer:
          'Individual setup takes under 60 seconds — install this procurement Chrome extension , connect your email account, and RFQ AutoPilot starts detecting RFQs immediately. For team deployment, allow 30–60 minutes to set up shared templates and connect team members\' accounts. Pro plan users receive a dedicated onboarding session. No IT infrastructure changes, no server installations, and no lengthy implementation projects.',
      },
      {
        question: 'Does RFQ AutoPilot work with my ERP system?',
        answer:
          'RFQ AutoPilot exports extracted data in CSV and Excel formats that can be imported into your ERP, quoting, or spreadsheet tools. Learn more about our RFQ automation software and how it fits your quoting workflow.',
      },
      {
        question: 'What\'s the typical payback period for a manufacturing company using RFQ AutoPilot?',
        answer:
          'Payback depends on your RFQ volume and how much manual entry the workflow replaces. The free plan covers 30 RFQs per month, so you can measure the time savings on your own documents before paying anything; paid plans start at $14.99/month, with the Pro plan at $300/year. To see where the manual time usually goes, read about quotation email automation.',
      },
    ],
  },
  {
    slug: 'ai-rfq-processing-tool',
    name: 'AI RFQ Processing Tool',
    title: 'AI RFQ Processing Tool for Quotes | RFQ AutoPilot',
    description:
      'Use AI to read RFQ emails and PDF attachments, extract buyer requirements, organize line items, and draft professional quote responses.',
    category: 'AI RFQ processing',
    audience: 'Teams that need AI assistance for RFQ intake, parsing, and quotation preparation',
    features: [
      'AI RFQ email parsing',
      'AI PDF data extraction',
      'Line item organization',
      'Quote draft generation',
      'Multi-format RFQ support',
      'Review-first automation workflow',
    ],
    keywords: ['ai rfq', 'ai quote generator', 'ai pdf extraction', 'rfq parsing', 'automated quote'],
        faq: [
      {
        question: 'How does the AI extract data from RFQ email content?',
        answer:
          'The AI reviews the request text and attachment context to identify buyer details, product requirements, quantities, dates, and commercial information for review.',
      },
      {
        question: 'What makes your AI PDF data extraction different from OCR tools?',
        answer:
          'OCR reads text. RFQ AutoPilot focuses on turning RFQ document content into structured, editable quote inputs that a salesperson can verify.',
      },
      {
        question: 'How accurate is the AI quotation generator?',
        answer:
          'AI output should be treated as a draft. Users must review extracted data, pricing, terms, and the final quotation before sending.',
      },
      {
        question: 'What happens if the AI cannot extract certain data?',
        answer:
          'The user can edit, correct, or add missing information manually before the quote is generated and sent.',
      },
      {
        question: 'Does RFQ AutoPilot integrate with our existing systems?',
        answer:
          'RFQ AutoPilot works directly inside your email workflow — Gmail, Outlook, Office 365, and IMAP accounts. Extracted data can be exported in CSV and Excel formats for import into your ERP, CRM, or quoting system. For the current list of supported integrations, contact support@rfqautopilot.com.',
      },
      {
        question: 'How does intelligent RFQ parsing handle different languages?',
        answer:
          'The AI supports 40+ languages including English, Spanish, French, German, Italian, Portuguese, Chinese (Simplified & Traditional), Japanese, Korean, Arabic, Hindi, Russian, and industry-specific technical terminology across languages. The system auto-detects language and processes multilingual RFQs where customers mix languages (common in international trade).',
      },
      {
        question: 'How long does implementation take?',
        answer:
          'Typical implementation: Day 1 — email integration and initial setup (30 minutes); Days 2-3 — product catalog import and field mapping; Week 1 — AI training on your historical RFQs; Week 2 — testing and accuracy validation; Week 3 — full deployment. Timing depends on catalog size and the document types you receive.',
      },
      {
        question: 'Do you store our RFQ data? What about customer privacy?',
        answer:
          'Data processed within your email environment when possible. Temporary storage: extracted data cached only during active processing session. You control data retention policies. Your RFQs are NEVER used to train our AI models. All data encrypted at rest and in transit. RFQ content is not used to train AI models, and privacy requests are handled per our privacy policy.',
      },
      {
        question: 'Can we customize which fields the AI extracts?',
        answer:
          'Yes, fully customizable. You can define custom fields specific to your industry, map customer terminology to your product codes, set extraction rules and validation criteria, create templates for repeat customers, and configure auto-responses for certain RFQ types. The AI learns your specific requirements and improves extraction accuracy for your unique use case.',
      },
      {
        question: 'What file size limits exist for PDF processing?',
        answer:
          'Current limits: Single PDF up to 50MB or 500 pages; email attachments up to 100MB total per email; batch processing with no limit on number of RFQs per day. Large documents are processed in segments. Enterprise plans offer increased limits if you regularly receive larger files.',
      },
      {
        question: 'How does AI RFQ automation handle pricing rules?',
        answer:
          'The AI quotation generator applies customer-specific pricing (volume discounts, contract prices, relationship tiers), product rules (minimum quantities, bundle pricing, promotional rates), dynamic pricing (cost-plus margins, competitive pricing algorithms), conditional logic (if/then rules based on order characteristics), and approval workflows for quotes exceeding authority limits.',
      },
      {
        question: 'Can the AI handle handwritten RFQs or scanned documents?',
        answer:
          'Yes. Our OCR engine processes scanned paper RFQs, photos of documents, handwritten quantities and notes (print writing), faxed documents, and low-quality images. Handwriting recognition works best with clear print writing. Cursive or unclear handwriting may require manual review, which the system will flag automatically.',
      },
      {
        question: 'What happens if the AI can\'t extract certain data?',
        answer:
          'RFQ AutoPilot uses confidence scoring. High-confidence fields are populated automatically; anything less certain is extracted but flagged for a quick review; fields the system cannot read are left blank with the original text highlighted for manual entry. You always maintain control — the AI speeds up processing but does not force uncertain data into your quotes.',
      },
    ],
  },
  {
    slug: 'quotation-email-automation',
    name: 'Quotation Email Automation',
    title: 'Quotation Email Automation for RFQ Replies | RFQ AutoPilot',
    description:
      'Turn RFQ data into professional quotation emails with branded PDF quotes, reusable templates, approval review, and faster buyer responses.',
    category: 'Quotation email automation',
    audience: 'Sales teams that send repetitive RFQ reply emails and quotation PDFs',
    features: [
      'RFQ reply draft generation',
      'Reusable quotation email templates',
      'Branded PDF attachment workflow',
      'Review and approval before sending',
      'Gmail and Outlook response support',
      'Quote follow-up workflow support',
    ],
    keywords: ['quotation email', 'quote email automation', 'rfq reply', 'email quote generator', 'quote response'],
        faq: [
      {
        question: 'How does the email quote generator work inside Gmail and Outlook?',
        answer:
          'RFQ AutoPilot helps organize RFQ details, build the quotation, generate a PDF, and prepare a response email for review in the normal inbox workflow.',
      },
      {
        question: 'Can I generate quotation in Gmail without switching to another tool?',
        answer:
          'The workflow is designed to stay close to Gmail and browser-based email work while still giving users a structured quote builder.',
      },
      {
        question: 'Will automated replies look robotic or templated to my customers?',
        answer:
          'Users can edit generated text and use templates as a starting point, so the final reply can still match the company tone and customer context.',
      },
      {
        question: 'What if the AI gets a price wrong in the quotation?',
        answer:
          'Pricing and commercial terms must be reviewed by the user before the quotation is sent to the buyer.',
      },
      {
        question: 'Can I automate quote replies email for different product categories?',
        answer:
          'Yes. You can create separate quotation templates and pricing rules for different product categories, divisions, or business lines. When the AI detects which category the RFQ falls into, it automatically selects the correct template, applies the right pricing structure, and includes category-specific terms. This works whether you sell industrial parts, technology products, building materials, or services.',
      },
      {
        question: 'Can I track which quotation emails have been opened or responded to?',
        answer:
          'Yes. RFQ AutoPilot includes quote tracking that shows: whether the customer opened your quotation email, how many times they viewed it, whether they clicked on any attached documents, time elapsed since quote was sent, and automated follow-up reminders at intervals you set. This helps your team prioritize follow-ups on engaged prospects and re-engage those who have not opened their quotes.',
      },
      {
        question: 'Does quotation reply automation work for services, not just products?',
        answer:
          'Yes. The system handles service quotations including hourly rate calculations, project-based pricing, milestone payment schedules, scope of work descriptions, service level agreements, and custom service packages. You configure service templates just like product templates, and the AI applies them based on the type of request detected.',
      },
      {
        question: 'How many quotation emails can the system generate per day?',
        answer:
          'Processing capacity depends on your plan: Starter Plan: up to 100 quotes per month. Professional Plan: up to 500 quotes per month. Enterprise Plan: unlimited quotes. There is no per-day cap within your monthly allocation. If you receive 50 RFQs on Monday morning, all 50 will be processed and drafts generated within minutes.',
      },
      {
        question: 'Can multiple team members use quotation email automation on the same account?',
        answer:
          'Yes. RFQ AutoPilot supports multi-user teams with individual inboxes connected per team member, shared product catalog and pricing database, role-based permissions (admin, quoter, approver, viewer), quote assignment and routing rules, team performance dashboard, and collision detection preventing duplicate quotes on the same RFQ. Professional and Enterprise plans include multi-user functionality.',
      },
      {
        question: 'How does the system handle RFQs that need manager approval before sending?',
        answer:
          'RFQ AutoPilot includes a built-in approval workflow. You set your own thresholds — for example, quote value above a chosen limit, discounts above a set percentage, or first orders from new customers. When a generated quote hits any threshold, it routes to the designated approver by email. The approver reviews, approves, or adjusts the quote, and it then returns to the sender for final delivery. The entire approval process stays within email.',
      },
    ],
  },
  {
    slug: 'rfq-data-extraction-from-pdf',
    name: 'RFQ Data Extraction from PDF',
    title: 'RFQ Data Extraction from PDF Attachments | RFQ AutoPilot',
    description:
      'Extract product names, quantities, specs, delivery details, and buyer requirements from PDF RFQs for faster quote preparation.',
    category: 'RFQ PDF extraction',
    audience: 'Teams that receive buyer RFQs as PDF files, forms, scans, and document attachments',
    features: [
      'PDF RFQ parsing',
      'Table and form extraction support',
      'Product and quantity identification',
      'Scanned document review workflow',
      'Editable extracted fields',
      'Quote builder handoff',
    ],
    keywords: ['pdf rfq', 'rfq data extraction', 'parse pdf', 'pdf quote request', 'ocr rfq'],
        faq: [
      {
        question: 'How does RFQ AutoPilot extract RFQ data from PDF files differently than copy-paste?',
        answer:
          'Instead of copying one field at a time, RFQ AutoPilot helps identify RFQ details and organize them into editable quote inputs for review.',
      },
      {
        question: 'Can the PDF RFQ parser handle PDFs created from different software?',
        answer:
          'The workflow is designed for different RFQ PDF layouts, but unusual formatting, scans, and complex tables may still need manual correction.',
      },
      {
        question: 'How does the system handle PDF RFQs with images or engineering drawings?',
        answer:
          'It can support document review workflows, but drawings, specifications, and critical technical information must be checked by qualified people.',
      },
      {
        question: 'Can I export extracted PDF data to Excel or my ERP system?',
        answer:
          'Extracted and reviewed information can support downstream workflows such as spreadsheets, CRM, ERP, and quote management processes.',
      },
      {
        question: 'What if the same product appears differently in two different PDF RFQs?',
        answer:
          'Our fuzzy matching algorithm handles product name variations across different buyers. "Stainless Steel Hex Bolt M10x50" from one customer and "SS Hex M10-50mm" from another are both matched to the same SKU in your catalog. The system learns from your corrections and builds an expanding synonym dictionary specific to your products and customers.',
      },
      {
        question: 'Can I extract data from PDF attachments in bulk?',
        answer:
          'Yes. If you receive multiple PDF RFQs at once or need to process a backlog, RFQ AutoPilot handles batch extraction. Select multiple emails with PDF attachments and process them simultaneously. Each PDF is extracted independently, and individual quotation drafts are created for each. Enterprise plans support unlimited daily batch processing. This feature is especially valuable for RFQ software for distributors managing high volumes.',
      },
      {
        question: 'How does parse RFQ attachments work for PDFs with multiple pages?',
        answer:
          'Multi-page PDF processing includes automatic page continuation detection. When a table starts on page 3 and continues on page 4, the AI recognizes this and merges the data into a single continuous table. Headers that appear only on the first page are applied to all subsequent pages. Page numbers, headers, and footers are filtered from the extracted data.',
      },
      {
        question: 'Does the extraction accuracy improve over time for my specific documents?',
        answer:
          'Yes. RFQ AutoPilot uses active learning to improve extraction for your specific document types. When you correct an extraction error, the AI learns from that correction and applies it to similar documents in the future, building understanding of your recurring customer formats.',
      },
      {
        question: 'What happens when a PDF contains both RFQ data and non-relevant content?',
        answer:
          'The AI uses content classification to distinguish between RFQ-relevant data like product lists, quantities, and delivery terms versus non-relevant content such as company boilerplate, legal disclaimers, and marketing content. Only relevant procurement data is extracted and presented for quoting. You can review what was captured and what was excluded.',
      },
      {
        question: 'Can I auto-read RFQ PDF files that are password-protected?',
        answer:
          'Yes, with the appropriate credentials. If you have the password to open the PDF, you can provide it to RFQ AutoPilot and the system will decrypt and process the document. For PDFs with print-only restrictions but no open password, the system can process them directly. We never store PDF passwords after the processing session ends.',
      },
    ],
  },
  {
    slug: 'gmail-chrome-extension-for-sales',
    name: 'Gmail Chrome Extension for Sales Teams',
    title: 'Gmail Chrome Extension for RFQ Sales Teams | RFQ AutoPilot',
    description:
      'Detect RFQ emails in Gmail, extract buyer requirements, generate branded quote PDFs, and prepare faster sales replies from one workflow.',
    category: 'Gmail sales extension',
    audience: 'Gmail and Google Workspace sales teams that handle RFQ emails',
    features: [
      'Gmail RFQ detection',
      'Sales inbox productivity workflow',
      'Attachment and buyer requirement extraction',
      'Quote PDF generation',
      'Reusable Gmail reply templates',
      'Chrome extension installation',
    ],
    keywords: ['gmail chrome extension', 'gmail sales extension', 'gmail rfq', 'google workspace', 'sales productivity'],
        faq: [
      {
        question: 'Is RFQ AutoPilot safe to install as a Chrome extension?',
        answer:
          'RFQ AutoPilot should be installed from the official Chrome Web Store and used according to your company email, security, and privacy policies.',
      },
      {
        question: 'Will the Chrome extension slow down my Gmail?',
        answer:
          'The extension is designed to support Gmail workflows without replacing Gmail. Performance can depend on browser, inbox, and attachment conditions.',
      },
      {
        question: 'Can I use this Gmail add-on if I use Google Workspace?',
        answer:
          'Yes. RFQ AutoPilot is designed for browser-based Gmail and Google Workspace sales workflows.',
      },
      {
        question: 'Will my customers know I am using an extension to generate quotes?',
        answer:
          'Customers receive your normal quotation response. Users can edit the email and PDF before sending so the final message reflects the business.',
      },
      {
        question: 'Does the extension work with multiple Gmail accounts?',
        answer:
          'Yes. If you manage multiple Gmail accounts — for example, a personal sales account and a shared sales@company.com account — you can connect each account to RFQ AutoPilot. The extension detects which account is currently active and processes RFQs accordingly. Product catalogs and templates can be shared across accounts or configured independently per account.',
      },
      {
        question: 'Can my entire sales team use the same Chrome extension with shared settings?',
        answer:
          'Yes. Solo and Pro plans support team configurations where: product catalog and pricing database are shared across all team members, quote templates are available to everyone, individual reps maintain their own Gmail connections and signatures, managers access team-wide analytics, admin controls who can modify pricing and templates, and quote assignment prevents two reps from quoting the same RFQ.',
      },
      {
        question: 'What Gmail data does the extension access?',
        answer:
          'RFQ AutoPilot accesses only: incoming email content (to detect and extract RFQ data), email attachments (to parse PDFs, Excel, and images), draft composition (to create quotation reply drafts), and email metadata (sender name, email address, date, subject). The extension does NOT access your contacts list, personal emails, browsing history, Google Drive files, Calendar, Maps, or other Google services.',
      },
      {
        question: 'Can I disable the extension for certain emails or senders?',
        answer:
          'Yes. You can configure exclusion rules including specific sender email addresses or domains to ignore, Gmail labels that should be excluded from scanning, time-based quiet hours when detection is paused, and a manual toggle to pause/resume the extension anytime. This ensures the extension only processes emails relevant to your sales quoting workflow.',
      },
      {
        question: 'How does the extension handle attachments larger than typical Gmail limits?',
        answer:
          'Gmail allows attachments up to 25MB. For PDFs and Excel files within that limit, RFQ AutoPilot processes them directly. Our RFQ data extraction from PDF handles files up to 50MB — including files shared via Google Drive links within emails (with your permission). For more on keeping RFQ emails organized, see our RFQ email automation guide .',
      },
      {
        question: 'Can I try the extension before committing to a paid plan?',
        answer:
          'Yes. RFQ AutoPilot offers a permanent free plan that includes 30 RFQs per month, 10 AI credits, basic email detection, standard templates, and an analytics dashboard. No credit card required. No trial expiration. Use it for free as long as you want. This is ideal for small business RFQ management . Upgrade to Solo or Pro only when your volume demands it.',
      },
      {
        question: 'What happens if I uninstall the extension?',
        answer:
          'If you uninstall RFQ AutoPilot: your Gmail account returns to its normal state immediately, no emails are affected or modified, your product catalog and templates are preserved on our servers for 90 days in case you reinstall, quote history and analytics remain accessible via web login, and you can reinstall anytime and pick up where you left off.',
      },
      {
        question: 'Can I use this Gmail add-on if I use Google Workspace (formerly G Suite)?',
        answer:
          'Yes. RFQ AutoPilot is fully compatible with Google Workspace accounts including Business Starter, Business Standard, Business Plus, and Enterprise editions. Google Workspace administrators can approve the extension for organization-wide deployment through the Google Admin console. Individual users within a Workspace organization can also install it independently if their admin policy allows Chrome extensions.',
      },
      {
        question: 'How does this compare to other sales productivity Gmail extensions like Streak or Mixmax?',
        answer:
          'Tools like Streak add CRM functionality to Gmail . Mixmax adds email tracking and sequences. RFQ AutoPilot adds RFQ processing and quotation generation — a capability none of those tools provide. They complement each other. Many users run RFQ AutoPilot alongside their existing Gmail sales tools. Think of RFQ AutoPilot as your inbox quoting engine. Also explore our Gmail Chrome extension for sales guide for a full comparison.',
      },
    ],
  },
  {
    slug: 'rfq-software-for-distributors',
    name: 'RFQ Software for Distributors',
    title: 'RFQ Software for Distributors | RFQ AutoPilot',
    description:
      'Help distributors process multi-SKU RFQs, extract line items, prepare pricing, generate branded quotes, and respond faster from the inbox.',
    category: 'Distributor RFQ software',
    audience: 'Distributors, wholesalers, parts suppliers, and inside sales teams',
    features: [
      'Multi-line distributor RFQ handling',
      'SKU and part number workflow support',
      'Shared inbox RFQ organization',
      'Pricing and term preparation',
      'Branded distributor quote PDFs',
      'Fast buyer response workflow',
    ],
    keywords: ['distributor rfq', 'wholesale quote', 'multi sku rfq', 'parts distributor', 'inside sales'],
        faq: [
      {
        question: 'Is RFQ AutoPilot built specifically for distribution companies?',
        answer:
          'Yes. The workflow is useful for distributors that receive frequent RFQs with part numbers, quantities, SKUs, and buyer-specific terms.',
      },
      {
        question: 'How does the system handle our catalog of 50,000+ SKUs?',
        answer:
          'RFQ AutoPilot helps structure quote request data, but catalog matching, pricing, availability, and ERP data should be verified by your team.',
      },
      {
        question: 'How does distributor RFQ management work for shared sales inboxes?',
        answer:
          'Teams can use the workflow to reduce missed quote requests and create a more consistent review process around shared sales email.',
      },
      {
        question: 'What if a customer requests a product we do not carry?',
        answer:
          'When the AI cannot match a requested product to your catalog, it flags that line item with a clear \'no match found\' indicator. The system provides several options: suggest similar products from your catalog that might serve as alternatives, leave the line item blank for manual handling, or mark it as \'sourcing required\' for your purchasing team. You control how unmatched items are handled in the quotation — include them with a note, exclude them, or hold the entire quote until sourcing is confirmed.',
      },
      {
        question: 'Can the wholesale RFQ tool handle RFQs that include competitor part numbers?',
        answer:
          'Yes. Many distributors maintain cross-reference databases that map competitor part numbers to their own catalog. RFQ AutoPilot integrates with your cross-reference data. When a buyer requests a product using a competitor\'s part number, the AI identifies the cross-reference and matches it to your equivalent product. If no cross-reference exists, the item is flagged for your team to identify manually. You can add new cross-references that the system remembers for future RFQs.',
      },
      {
        question: 'Does the system check inventory before generating a quote?',
        answer:
          'With ERP integration enabled, RFQ AutoPilot checks real-time inventory levels for each line item during quote generation. The quotation email includes availability status — in stock, limited stock, backordered, or special order. Lead times are calculated based on current inventory and expected replenishment dates. If an item is out of stock, the system can suggest alternative products or provide an estimated availability date. Without ERP integration, the system generates quotes based on pricing only and notes that availability should be confirmed.',
      },
      {
        question: 'How does pricing work for distributors with multiple warehouses or branches?',
        answer:
          'RFQ AutoPilot supports multi-location distributors with branch-specific configurations. Each branch can maintain its own product availability, regional pricing adjustments, and shipping calculations. When an RFQ is processed, the system can price from the nearest warehouse, the lowest-cost location, or the branch with available stock — depending on your configuration. Centralized pricing rules apply across all branches while allowing location-specific overrides.',
      },
      {
        question: 'Can we track which RFQs converted to orders?',
        answer:
          'Yes. The analytics dashboard tracks the complete lifecycle of each RFQ from receipt through quotation to order conversion. You can mark quotes as won, lost, or pending. Win/loss analysis shows your conversion rates by customer, product category, quote value, response time, and sales rep. This data helps identify patterns — which customers convert most often, which products win competitively, and how response speed correlates with win rates. You can export this data for reporting in your own tools.',
      },
      {
        question: 'Is RFQ AutoPilot suitable for small distributors with 5–10 daily RFQs?',
        answer:
          'Absolutely. The free plan supports 30 RFQs per month, which is perfect for small distributors processing 1–2 RFQs per day. Even at low volumes, automating detection and data entry saves time on every quote. As your business grows and RFQ volume increases, you upgrade to Solo or Pro plans seamlessly.',
      },
      {
        question: 'How quickly can our distribution sales team get started?',
        answer:
          'Most distributor teams are processing live RFQs within one business day. The setup process involves three steps. First, install the Chrome extension or Outlook add-in, which takes 30 seconds. Second, upload your product catalog via CSV or connect your ERP, which takes 15 minutes to 2 hours depending on catalog size. Third, process your first RFQ, which happens in under 5 minutes. No lengthy implementation project. No consultant engagement. No training weeks. Your team installs, uploads products, and starts quoting.',
      },
      {
        question: 'What makes this different from our ERP\'s quoting module?',
        answer:
          'ERP quoting modules require your team to log into the ERP, manually create a quote document, search for each product, enter quantities, and build the quote from scratch inside the ERP interface. The RFQ email still needs to be read separately, and data is re-entered manually. RFQ AutoPilot works in the opposite direction — it starts from the email where the RFQ arrives, extracts all data automatically, and pushes it into the quote. Your ERP remains the system of record, but the painful data entry step between email and ERP is eliminated. Many distributors use RFQ AutoPilot as the front-end that feeds their ERP quoting module. Explore more RFQ automation resources:',
      },
      {
        question: 'Can we load different price lists for different customer accounts?',
        answer:
          'Yes. The distributor quotation software supports unlimited pricing configurations including customer-specific price lists, tiered pricing by customer category, volume-based price breaks, contract pricing with expiration dates, cost-plus markup rules, and promotional pricing schedules. When the AI identifies the customer from their email, it pulls the correct pricing automatically. You can manage pricing through the extension settings or sync directly from your ERP pricing module.',
      },
    ],
  },
  {
    slug: 'rfq-management-for-export-companies',
    name: 'RFQ Management for Export Companies',
    title: 'RFQ Management for Export Companies | RFQ AutoPilot',
    description:
      'Manage international RFQs with multilingual intake, currency-aware quotation workflows, export terms, and faster buyer replies.',
    category: 'Export RFQ management',
    audience: 'Exporters, importers, trading companies, and international B2B sales teams',
    features: [
      'International RFQ workflow support',
      'Multilingual RFQ review',
      'Currency and payment term workflow',
      'Incoterms and export quote support',
      'Time-zone friendly response process',
      'Gmail and Outlook RFQ handling',
    ],
    keywords: ['export rfq', 'international quote', 'import export', 'incoterms', 'multilingual rfq'],
        faq: [
      {
        question: 'How does RFQ AutoPilot handle RFQs in languages my team does not speak?',
        answer:
          'RFQ AutoPilot can help structure multilingual RFQ information, but users should verify translations, terms, and commercial details before responding.',
      },
      {
        question: 'Does the system understand international trade terms like Incoterms?',
        answer:
          'RFQ AutoPilot can support export quote workflows that include trade terms, but official Incoterms, freight, duties, and compliance details must be verified.',
      },
      {
        question: 'Can I use this tool if my company uses both Gmail and Outlook across different offices?',
        answer:
          'Yes. RFQ AutoPilot is designed for Gmail and Outlook-oriented RFQ workflows used by distributed sales teams.',
      },
      {
        question: 'Can RFQ AutoPilot handle RFQs from B2B marketplaces like Alibaba or Global Sources?',
        answer:
          'Yes. When B2B marketplace platforms send email notifications about buyer inquiries, RFQ AutoPilot detects these notification emails as RFQs. The AI extracts the buyer\'s product requirements, quantities, and specifications from the notification content. A quotation draft is generated that you can send via email or adapt for the marketplace platform. This works with Alibaba, Global Sources, IndiaMART, TradeIndia, Made-in-China, EC21, and other major international B2B platforms that send email-based inquiry alerts.',
      },
      {
        question: 'How does the import export quote software handle products with country-specific compliance requirements?',
        answer:
          'You can configure compliance and certification databases within RFQ AutoPilot. When the AI detects a buyer\'s country, it cross-references your compliance database and includes relevant certification references in the quotation. For example, exports to Saudi Arabia automatically include SASO certification notes. Exports to the EU include CE marking references. Exports to the US include FDA or UL references where applicable. You maintain the compliance database, and the AI applies it automatically per destination country.',
      },
      {
        question: 'Can I set different pricing for different export markets?',
        answer:
          'Yes. The RFQ tool for trading companies supports market-specific pricing strategies. You can configure different price lists by region, country, or individual customer. For example, you might offer one price structure for Middle Eastern markets, another for European markets, and a third for African markets. Within each region, customer-specific pricing overrides are also supported. The AI identifies the buyer\'s market from their email domain, location, or your customer database and applies the correct regional pricing automatically.',
      },
      {
        question: 'How does the system handle RFQs that arrive outside business hours?',
        answer:
          'RFQ detection runs 24/7 regardless of your business hours. When an RFQ arrives at 3 AM your time, the system detects it, extracts all data, matches products, applies pricing, and prepares a draft quotation. When your team opens their inbox in the morning, the draft is ready for review and sending. For high-priority customers, you can configure auto-send rules that dispatch quotations automatically without waiting for human review — ensuring overseas buyers receive responses within minutes even when your office is closed.',
      },
      {
        question: 'We export to 50+ countries. Can the system handle that volume of international complexity?',
        answer:
          'Absolutely. RFQ AutoPilot is designed for exactly this level of global complexity. There is no limit on the number of countries, currencies, languages, or customer accounts you configure. Trading companies exporting to 50, 80, or 100+ countries use the system with full country-specific pricing, compliance, and template configurations. The AI\'s performance does not degrade with geographic complexity — a 50-country setup processes just as quickly as a 5-country setup.',
      },
      {
        question: 'Does international RFQ management work for import companies too?',
        answer:
          'Yes. While our messaging emphasizes exports, import companies benefit equally. If you source products internationally and receive quotes from overseas suppliers, RFQ AutoPilot helps you process incoming supplier quotations, compare pricing across suppliers in different currencies, normalize quotes to a common currency for comparison, and manage your procurement RFQ workflow. The multi-language and multi-currency capabilities work in both directions — sending RFQs to international suppliers or receiving RFQs from international buyers.',
      },
      {
        question: 'Can the export RFQ tool generate quotation replies in the buyer\'s language?',
        answer:
          'Yes. You can configure quotation templates in multiple languages. When the AI detects a buyer\'s language preference from their email, it selects the appropriate language template for the quotation reply. You can also create bilingual quotes — for example, English and Arabic side by side — which is common in Middle Eastern trade. The greeting, product descriptions, terms, and closing are all translated to match the buyer\'s language while maintaining your intended meaning and tone.',
      },
      {
        question: 'How accurate are the automatic currency conversions?',
        answer:
          'Exchange rates are sourced from reliable financial data providers and updated multiple times daily. Conversion uses current market rates, shown transparently on the quote. For quotation purposes, you can choose to apply a currency buffer — a small margin you define to protect against rate fluctuations during the quote validity period. You can also lock exchange rates at the time of quoting, ensuring the price remains consistent if the buyer accepts within the validity window. All conversions are transparent — the quote shows the exchange rate used and the date it was applied.',
      },
    ],
  },
  {
    slug: 'outlook-add-in-for-rfq',
    name: 'Outlook Add-in for RFQ Processing',
    title: 'Outlook Add-in for RFQ Processing and Quotes | RFQ AutoPilot',
    description:
      'Process Outlook RFQ emails with automatic request detection, PDF data extraction, quote drafting, and professional quotation replies.',
    category: 'Outlook RFQ add-in',
    audience: 'Microsoft Outlook sales teams that receive RFQs by email',
    features: [
      'Outlook RFQ detection workflow',
      'Email and PDF attachment extraction',
      'Shared mailbox RFQ support',
      'Professional quotation reply drafting',
      'Quote PDF preparation',
      'Microsoft sales workflow support',
    ],
    keywords: ['outlook add-in', 'outlook rfq', 'microsoft outlook quote', 'shared mailbox', 'outlook sales'],
        faq: [
      {
        question: 'Does the Outlook RFQ tool work with the desktop version of Outlook or only the web version?',
        answer:
          'The page describes Outlook RFQ workflows across common Outlook environments. Exact availability should be confirmed for your Outlook version and deployment setup.',
      },
      {
        question: 'Will the Outlook add-in conflict with other add-ins we already use?',
        answer:
          'RFQ AutoPilot is designed to support the RFQ workflow without replacing existing sales, CRM, or email tools.',
      },
      {
        question: 'Does the RFQ automation Outlook add-in work with shared mailboxes?',
        answer:
          'Shared mailbox workflows are useful for RFQ teams, but setup should match your Microsoft 365, permissions, and sales routing process.',
      },
      {
        question: 'How does the add-in handle Outlook email signatures?',
        answer:
          'Users should review the generated response and make sure the final email includes the correct signature, terms, and attachments before sending.',
      },
      {
        question: 'How does the Microsoft Outlook quote add-in handle Outlook rules and folders?',
        answer:
          'RFQ AutoPilot works harmoniously with your existing Outlook rules and folder structure. If you have rules that automatically move emails to specific folders, the add-in detects RFQs in those destination folders as well — not just the main inbox. You can configure the add-in to monitor specific folders, all folders, or only the inbox. Outlook categories applied by the add-in can be used in your own rules for further organization. The add-in never overrides or conflicts with your existing rule configurations.',
      },
      {
        question: 'How do we get RFQ AutoPilot set up for our Outlook team?',
        answer:
          'RFQ AutoPilot is distributed as a browser extension — install it from the Chrome Web Store and connect your email account to get started. For team rollouts, contact support@rfqautopilot.com and we will help with setup and configuration.',
      },
      {
        question: 'Can the Outlook extension for quoting work offline?',
        answer:
          'The add-in requires an internet connection for AI processing features including RFQ detection, data extraction, product matching, and quote generation — these functions rely on our cloud AI models. However, Outlook\'s native offline capabilities are not affected by the add-in. You can read emails offline as usual. When you reconnect to the internet, the add-in resumes processing any RFQ emails that arrived during the offline period. For field sales teams with intermittent connectivity, extracted data and draft quotes are preserved if connectivity drops mid-process.',
      },
      {
        question: 'We use Exchange on-premises, not Microsoft 365. Does the add-in still work?',
        answer:
          'Yes, with some requirements. RFQ AutoPilot\'s Outlook add-in is compatible with on-premises Exchange Server 2016, 2019, and Exchange Server Subscription Edition. Your Exchange server must support the Office Add-in platform for Exchange (which these versions do). Your Exchange administrator deploys the add-in through Exchange Admin Center. For older Exchange versions (2013 or earlier), compatibility may be limited — contact our team for a specific assessment. Hybrid environments running both on-premises Exchange and Exchange Online are fully supported.',
      },
      {
        question: 'Can I use the add-in with a personal Outlook.com or Hotmail account?',
        answer:
          'Yes. RFQ AutoPilot works with personal Microsoft accounts including Outlook.com, Hotmail.com, and Live.com email addresses. For freelance sales professionals, independent distributors, or small business owners using personal Microsoft email, the add-in provides the same RFQ detection, extraction, and quoting capabilities. Simply install from the Add-ins menu in Outlook on the Web or the Outlook desktop app connected to your personal account.',
      },
      {
        question: 'How does the add-in perform with large attachments common in B2B RFQs?',
        answer:
          'The add-in processes email attachments up to 50MB per file, which covers the vast majority of PDF, Excel, and Word documents used in B2B procurement. Multi-page PDFs with 200+ pages, large Excel workbooks with thousands of rows, and complex documents are all handled without performance issues. Processing happens on our cloud servers, so your Outlook performance is not affected by attachment size.',
      },
      {
        question: 'What is the difference between installing this and installing a full desktop application?',
        answer:
          'An Outlook add-in is fundamentally different from a traditional desktop application. There is no .exe file to download, no installation wizard, no system requirements beyond having Outlook, and no impact on your computer\'s performance. The add-in runs within Outlook\'s sandboxed environment — it cannot access your file system, other applications, or system resources outside of Outlook. Updates happen automatically through Microsoft\'s platform. It is lighter, safer, and simpler than any desktop software installation.',
      },
      {
        question: 'Will RFQ AutoPilot conflict with the other tools we already use?',
        answer:
          'RFQ AutoPilot works alongside the other tools in your inbox. It does not modify, move, or delete existing emails, and it does not interfere with other extensions or add-ins your team already uses.',
      },
      {
        question: 'Can our IT admin control which users get access to the add-in?',
        answer:
          'Yes. Through Microsoft 365 Admin Center centralized deployment , your IT administrator controls exactly who has access. Options include deploying to the entire organization, to specific Azure AD security groups, or to individual users by name. Permissions can be set as optional (users choose to enable), enabled (on by default but can be disabled), or mandatory (always active, cannot be disabled by users). Access can be revoked at any time through the admin center.',
      },
    ],
  },
  {
    slug: 'procurement-chrome-extension',
    name: 'Procurement Chrome Extension',
    title: 'Procurement Chrome Extension | RFQ AutoPilot',
    description:
      'Use a Chrome extension to detect RFQs, extract procurement data, compare request details, and prepare quote responses in Gmail or Outlook.',
    category: 'Procurement Chrome extension',
    audience: 'Procurement, sourcing, and sales teams that manage RFQs in the browser',
    features: [
      'Browser-based procurement workflow',
      'RFQ email detection',
      'Procurement data extraction',
      'Supplier and quote comparison support',
      'ERP-ready export workflow',
      'Gmail and Outlook support',
    ],
    keywords: ['procurement chrome extension', 'procurement automation', 'sourcing extension', 'rfq procurement', 'supplier quote'],
        faq: [
      {
        question: 'Does RFQ AutoPilot work with Outlook?',
        answer:
          'Yes. RFQ AutoPilot supports Gmail and Outlook-oriented RFQ workflows from the browser.',
      },
      {
        question: 'Can multiple team members use RFQ AutoPilot?',
        answer:
          'Teams can choose a plan and workflow that matches their RFQ volume, users, and internal review process.',
      },
      {
        question: 'What file types can the extension extract data from?',
        answer:
          'RFQ AutoPilot is designed for common RFQ email and attachment workflows such as PDFs, spreadsheets, documents, and images.',
      },
      {
        question: 'How is RFQ AutoPilot different from a full procurement platform?',
        answer:
          'RFQ AutoPilot is a focused RFQ-to-quote browser workflow. It can complement larger procurement systems instead of replacing them.',
      },
      {
        question: 'Does it integrate with my ERP or procurement system?',
        answer:
          'RFQ AutoPilot supports one-click data export to CSV and Excel, which can be imported into your ERP or P2P system. Explore our full RFQ automation software capabilities.',
      },
      {
        question: 'Is my data secure?',
        answer:
          'Yes. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). Your data is never used to train public AI models. We offer a detailed security questionnaire and data processing agreement for enterprise customers.',
      },
      {
        question: 'What email data does the extension access?',
        answer:
          'RFQ AutoPilot only accesses the content of emails that it identifies as RFQ-related, along with their attachments. It does not scan, store, or process personal emails, contacts, or browsing activity. All permissions are clearly disclosed in the Chrome Web Store listing before you install — built to follow Chrome extension developer guidelines .',
      },
      {
        question: 'Is RFQ AutoPilot free?',
        answer:
          'Yes — RFQ AutoPilot offers a free tier that lets you process a set number of RFQs per month. See the full pricing plans for details. Paid plans unlock higher volume processing, team collaboration features, advanced AI extraction, and priority support. There are no long-term contracts — upgrade or cancel anytime.',
      },
    ],
  },
];

export const primaryLandingLinks = landingSeoPages.map(({ slug, name, description, category }) => ({
  slug,
  name,
  description,
  category,
  href: `/${slug}`,
}));

export function getLandingSeo(slug: string) {
  const page = landingSeoPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Missing landing SEO data for ${slug}`);
  return page;
}

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    email: site.supportEmail,
  };
}

export function buildLandingSchemas(page: LandingSeo) {
  const url = `${baseUrl}/${page.slug}`;
  // Page-scoped entity id. A shared `${baseUrl}/#software` id made every landing
  // page assert a different `url` for the same entity, which is a conflicting
  // machine-readable claim across 17 pages.
  const softwareId = `${url}#software`;

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': softwareId,
    name: site.name,
    alternateName: page.name,
    description: page.description,
    url,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Chrome Browser, Gmail, Outlook',
    browserRequirements: 'Requires a Chromium-based browser for extension workflows.',
    downloadUrl: site.chromeStoreUrl,
    featureList: page.features,
    audience: {
      '@type': 'Audience',
      audienceType: page.audience,
    },
    publisher: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.companyUrl,
      logo: `${baseUrl}/logo.png`,
    },
    brand: {
      '@type': 'Brand',
      name: site.name,
    },
    offers: pricingPlans.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: String(plan.monthly),
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url,
    })),
    sameAs: [site.chromeStoreUrl],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: baseUrl },
      { '@type': 'ListItem', position: 2, name: page.name, item: url },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title.replace(` | ${site.name}`, ''),
    description: page.description,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: site.name,
      url: baseUrl,
    },
    about: {
      '@id': softwareId,
    },
    audience: {
      '@type': 'Audience',
      audienceType: page.audience,
    },
  };

  return [organizationSchema(), softwareSchema, breadcrumbSchema, faqSchema, webPageSchema];
}

function scoreLanding(page: LandingSeo, corpus: string) {
  let score = 0;
  const haystack = corpus.toLowerCase();
  const pageTerms = [page.name, page.category, page.slug.replace(/-/g, ' '), ...page.keywords];

  for (const term of pageTerms) {
    const normalized = term.toLowerCase();
    if (haystack.includes(normalized)) score += normalized.length > 18 ? 6 : 4;
  }

  if (haystack.includes('gmail') && page.slug.includes('gmail')) score += 8;
  if (haystack.includes('outlook') && page.slug.includes('outlook')) score += 8;
  if (haystack.includes('pdf') && page.slug.includes('pdf')) score += 8;
  if (haystack.includes('manufacturer') && page.slug.includes('manufacturers')) score += 8;
  if (haystack.includes('distributor') && page.slug.includes('distributors')) score += 8;
  if (haystack.includes('export') && page.slug.includes('export')) score += 8;
  if (haystack.includes('procurement') && page.slug.includes('procurement')) score += 8;
  if (haystack.includes('email') && page.slug.includes('email')) score += 5;
  if (page.slug === 'rfq-software') score += 2;
  if (page.slug === 'rfq-software' && (haystack.includes('rfq software') || haystack.includes('best rfq') || haystack.includes('best-rfq'))) {
    score += 14;
  }
  if (
    page.slug === 'request-for-quote-software' &&
    (haystack.includes('request for quote') || haystack.includes('rfq management') || haystack.includes('quote management'))
  ) {
    score += 16;
  }
  if (page.slug === 'rfq-autopilot-vs-zanus' && (haystack.includes('zanus') || haystack.includes('zanusai'))) {
    score += 30;
  }
  if (page.slug === 'rfq-automation-software' && haystack.includes('automation')) score += 8;

  return score;
}

const priorityLandingSlugs = new Set(['rfq-software', 'request-for-quote-software', 'rfq-autopilot-vs-zanus']);

export function getBlogLandingLinks(post: {
  id: string;
  data: {
    title: string;
    description: string;
    category: string;
  };
}) {
  const corpus = `${post.id} ${post.data.title} ${post.data.description} ${post.data.category}`;

  const ranked = landingSeoPages
    .map((page) => ({ ...page, score: scoreLanding(page, corpus) }))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  const picked = ranked.slice(0, 4);
  if (!picked.some((page) => priorityLandingSlugs.has(page.slug))) {
    const fallback = ranked
      .filter((page) => priorityLandingSlugs.has(page.slug))
      .sort((a, b) => b.score - a.score)[0];
    if (fallback) picked[picked.length - 1] = fallback;
  }

  return picked
    .map(({ slug, name, description, category }) => ({
      slug,
      name,
      description,
      category,
      href: `/${slug}`,
      url: `${baseUrl}/${slug}`,
    }));
}
