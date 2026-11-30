import type { LandingSeo } from './landingSeo';

export type KeywordLink = {
  href: string;
  label: string;
  note: string;
};

export type KeywordSection = {
  id?: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: KeywordLink[];
};

export type ComparisonRow = {
  label: string;
  left: string;
  right: string;
};

export type KeywordPage = {
  slug: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  lede: string;
  featuresHeading: string;
  featuresIntro: string;
  stepsTitle: string;
  steps: { title: string; body: string }[];
  audiencesTitle: string;
  audiences: { title: string; body: string; href: string; label: string }[];
  sections: KeywordSection[];
  comparison?: {
    caption: string;
    leftName: string;
    rightName: string;
    rows: ComparisonRow[];
    sources: { href: string; label: string; note: string }[];
    asOf: string;
  };
};

const steps = [
  {
    title: 'Install the extension',
    body: 'Add RFQ AutoPilot from the Chrome Web Store and open Gmail or Outlook in the browser. The free plan does not require a credit card.',
  },
  {
    title: 'Catch the request',
    body: 'The extension looks at email context, request language, and attachment signals to surface messages that look like requests for quotation.',
  },
  {
    title: 'Review what was extracted',
    body: 'Line items, quantities, and details from the email and common attachments are laid out for a person to check before any quote is built.',
  },
  {
    title: 'Export a branded quotation',
    body: 'Add price, lead time, validity, payment, and delivery terms, then export a PDF. Nothing is treated as ready to send until someone on your team reviews it.',
  },
];

export const keywordSeoPages: LandingSeo[] = [
  {
    slug: 'rfq-software',
    name: 'RFQ Software',
    title: 'RFQ Software for Supplier Quote Teams | RFQ AutoPilot',
    description:
      'RFQ software for suppliers who quote from email. See how RFQ AutoPilot detects requests, drafts branded PDFs, and what the free plan includes.',
    category: 'RFQ software',
    audience: 'Suppliers, distributors, manufacturers, wholesalers, and B2B sales teams that answer buyer RFQs',
    features: [
      'RFQ email detection in Gmail and Outlook',
      'Extraction from the message and common attachments',
      'Editable quotation line items and commercial terms',
      'Branded PDF quote export',
      'Human review before a response goes out',
      'Free plan, plus Solo and Pro when volume grows',
    ],
    keywords: ['rfq software', 'best rfq software', 'rfq engine', 'quotation software', 'rfq tool'],
    faq: [
      {
        question: 'What is RFQ software?',
        answer:
          'RFQ software helps a business create, receive, organize, or answer requests for quotation. Buyer-side tools send requests to suppliers and compare the quotes that come back. Supplier-side tools, including RFQ AutoPilot, help a sales team turn an inbound request into a reviewed quotation.',
      },
      {
        question: 'Is RFQ AutoPilot RFQ software or only a Chrome extension?',
        answer:
          'It is RFQ software delivered as a Chrome extension. You stay in Gmail or Outlook, detect quote requests, extract the details, build a branded quotation, and export a PDF. It is not a source-to-pay suite and it does not replace your ERP.',
      },
      {
        question: 'What does “RFQ engine” mean here?',
        answer:
          'On this site, the RFQ engine is the workflow that detects a request, pulls line items and quantities out of the email and attachments, and prepares a quotation draft for review. RFQ AutoPilot is that engine inside the browser. It is not a separate product from the extension.',
      },
      {
        question: 'Does this replace SAP Ariba, Coupa, or a full procurement platform?',
        answer:
          'No. Those platforms are built for organizations that run sourcing events, supplier records, and purchasing controls. RFQ AutoPilot is for the team that receives a buyer RFQ by email and needs a faster path to a professional quote. Many companies keep both.',
      },
      {
        question: 'Who is this RFQ software for?',
        answer:
          'Suppliers, distributors, wholesalers, manufacturers, and other B2B sales teams whose quote requests arrive in a shared or personal mailbox. If your job is to send RFQs out and score competing bids, use a procurement tool instead.',
      },
      {
        question: 'What does the free plan include?',
        answer:
          'The free plan includes up to 30 RFQ captures a month, 10 AI credits, basic email and attachment extraction, the standard quote builder, standard PDF export, and Chrome extension access. Solo is $14.99 a month and Pro is $29.99 a month.',
      },
      {
        question: 'How is this page different from the RFQ automation page?',
        answer:
          'This page explains the RFQ software category and whether the product fits. The RFQ automation software page focuses on the inbox workflow: detection, extraction, and the quotation draft. Both describe the same Chrome extension, so there is not a second automation URL.',
      },
      {
        question: 'Can it read PDF and spreadsheet attachments?',
        answer:
          'Yes. The workflow is built for RFQ emails and common attachments such as PDFs, spreadsheets, and documents. Extracted values still have to be checked against the original file before you price or send anything.',
      },
    ],
  },
  {
    slug: 'request-for-quote-software',
    name: 'Request for Quote Software',
    title: 'Request for Quote Software for Sales Teams | RFQ AutoPilot',
    description:
      'Request for quote and RFQ management software for inbound emails. Extract line items, draft a branded quote, and review it before you reply.',
    category: 'Request for quote software',
    audience: 'Sales and quotation teams that need to manage inbound requests for quote',
    features: [
      'One place to work an inbound request for quote',
      'Detection of RFQ emails in Gmail and Outlook',
      'Structured line items instead of a copied thread',
      'Quote status you can review before sending',
      'Branded PDF and standard export formats',
      'CSV and Excel export for the CRM or ERP you already use',
    ],
    keywords: [
      'request for quote software',
      'request for quotation software',
      'rfq management software',
      'rfq management',
      'quote management software',
    ],
    faq: [
      {
        question: 'What is request for quote software?',
        answer:
          'Request for quote software helps a team handle requests for quotation, also called RFQs. Depending on the product, that can mean sending requests to suppliers or answering requests that customers send you. RFQ AutoPilot is built for the second job: an inbound email that needs a professional quote.',
      },
      {
        question: 'Is RFQ management software the same thing?',
        answer:
          'The names overlap. RFQ management software usually means keeping each request, its deadline, and its quote in a system instead of a personal inbox. This page covers both “request for quote software” and “RFQ management software” because a second URL would target the same search and the same product.',
      },
      {
        question: 'How does RFQ AutoPilot manage a request after the email arrives?',
        answer:
          'It surfaces the message, extracts the commercial details, and gives you a quotation workflow with line items, terms, and a PDF. You still decide the price, confirm the specification, and choose when to reply. The extension does not send the quote on its own.',
      },
      {
        question: 'Can it send one request to many suppliers and score the replies?',
        answer:
          'No. That is buyer-side RFQ management. RFQ AutoPilot does not run a supplier panel, compare competing bids, or create a purchase order. If that is the job, read the Zanus comparison and look at procurement platforms.',
      },
      {
        question: 'What does the free plan include?',
        answer:
          'Up to 30 RFQ captures a month, 10 AI credits, basic email and attachment extraction, the standard quote builder, standard PDF export, and Chrome extension access. Paid plans raise the limits: Solo is $14.99 a month and Pro is $29.99 a month.',
      },
      {
        question: 'Which file types can the workflow read?',
        answer:
          'RFQ emails plus common attachments such as PDFs, spreadsheets, and documents. Scanned files and unusual layouts need a person to confirm the extracted values.',
      },
      {
        question: 'Will this replace our CRM?',
        answer:
          'No. Extracted RFQ data can be exported to CSV and Excel so you can import it into the CRM or ERP you already run. The extension is the quote workflow, not the system of record for customers.',
      },
    ],
  },
  {
    slug: 'rfq-autopilot-vs-zanus',
    name: 'RFQ AutoPilot vs Zanus AI',
    title: 'RFQ AutoPilot vs Zanus AI | RFQ Software Alternative',
    description:
      'Compare RFQ AutoPilot and Zanus AI for RFQ software. Supplier inbox quotes versus buyer bid comparison and quote-desk tools, from public pages.',
    category: 'RFQ software comparison',
    audience: 'Teams comparing RFQ AutoPilot with Zanus AI, including searches for Zanus RFQ software',
    features: [
      'Chrome extension for Gmail and Outlook RFQ emails',
      'Inbound request detection and attachment extraction',
      'Branded quotation PDF after human review',
      'Free, Solo, and Pro plans published on this site',
      'No supplier-bid scoring or purchase-order module',
      'A factual comparison with public Zanus AI pages',
    ],
    keywords: ['rfq software zanus', 'rfq software zanusai', 'zanus ai', 'zanus alternative', 'zanusai'],
    faq: [
      {
        question: 'Is RFQ AutoPilot a Zanus AI alternative?',
        answer:
          'Only for the slice of work both can touch: helping a business answer a price request. RFQ AutoPilot is a Chrome extension that turns inbound RFQ email into a reviewed quotation. Zanus AI publishes a wider platform. Its Back Office RFQ desk sends requests to suppliers and compares their quotes. Its Front Office quote desk answers phone, chat, email, and web-form requests. Those are different products.',
      },
      {
        question: 'What does Zanus publish about RFQ software?',
        answer:
          'The Zanus Back Office RFQ page says you build a request from a specification, send it to approved suppliers, and read quotes that come back as PDFs, spreadsheets, email tables, or images. The software drafts a line-by-line comparison and a person awards the business. It also says a purchase order can be created after the award. That page does not list a price.',
      },
      {
        question: 'Does Zanus only help the buying team?',
        answer:
          'No. Besides the buyer-side RFQ desk, Zanus publishes Front Office tools for sellers. Quote Desk is described as quote management that answers price requests and prices lines from your own list. Proposal Studio is described as software that reads a buyer’s request and drafts a proposal from your knowledge and rate card. A person still approves what gets sent.',
      },
      {
        question: 'Does RFQ AutoPilot compare supplier bids or create purchase orders?',
        answer:
          'No. It does not send an RFQ to a panel of suppliers, rank their bids, or create a purchase order. Your team uses it to respond to a customer’s request with a quotation you have reviewed.',
      },
      {
        question: 'How do the published prices compare?',
        answer:
          'RFQ AutoPilot lists Free at $0, Solo at $14.99 a month ($149 a year), and Pro at $29.99 a month ($299 a year). Zanus publishes Front Office plans of ANSWER at $409 a month plus $990 onboarding, SELL at $825 a month, and CLOSE at $1,659 a month, with quoting automation listed on CLOSE. SCALE is custom. Those Zanus prices are per company, not per seat. The Back Office RFQ page we reviewed did not publish a price, so this page does not guess one.',
      },
      {
        question: 'Which fits a supplier that quotes from Gmail or Outlook?',
        answer:
          'RFQ AutoPilot is the one built to live in that mailbox workflow. Zanus Quote Desk says email requests land on its own Inbound list and that there is nothing to install. It also covers phone and website chat, which RFQ AutoPilot does not. Pick the product that matches the channels you actually sell on.',
      },
      {
        question: 'Is RFQ AutoPilot affiliated with Zanus or ZanusAI?',
        answer:
          'No. Zanus, Zanus AI, and zanusai.com are third-party names. Facts on this page come from their public pages and can change. Confirm anything important on their site before you buy.',
      },
    ],
  },
];

export const keywordPages: KeywordPage[] = [
  {
    slug: 'rfq-software',
    eyebrow: 'RFQ software',
    h1: 'RFQ Software',
    h1Accent: 'for teams that quote from the inbox',
    lede: 'RFQ software is any system that helps a company create, track, or answer a request for quotation. RFQ AutoPilot is the supplier-side version: a Chrome extension that turns Gmail and Outlook RFQ emails into branded quotations your team still reviews.',
    featuresHeading: 'What this RFQ software actually does',
    featuresIntro:
      'The list below is the product as this site already describes it. It is a browser workflow for inbound quote requests, not a claim that every RFQ platform does the same work.',
    stepsTitle: 'How RFQ AutoPilot works',
    steps,
    audiencesTitle: 'Who this RFQ software is for',
    audiences: [
      {
        title: 'Distributors and wholesalers',
        body: 'Multi-line requests, part numbers, and buyer delivery dates arrive by email. The extension gives inside sales a structured quote instead of a forwarded thread.',
        href: '/rfq-software-for-distributors',
        label: 'RFQ software for distributors',
      },
      {
        title: 'Manufacturers',
        body: 'Industrial sales teams can organize the commercial response around the email and its attachments. Engineering still confirms the specification. The extension does not calculate manufacturing cost.',
        href: '/rfq-software-for-manufacturers',
        label: 'Manufacturing RFQ software',
      },
      {
        title: 'Exporters',
        body: 'Export desks that answer overseas price requests from a shared mailbox can keep the quotation format consistent without standing up a new ERP.',
        href: '/rfq-management-for-export-companies',
        label: 'RFQ management for export companies',
      },
      {
        title: 'Anyone comparing Zanus',
        body: 'If you searched for Zanus RFQ software, the products do different jobs. Read the comparison before you treat either name as a drop-in replacement.',
        href: '/rfq-autopilot-vs-zanus',
        label: 'RFQ AutoPilot vs Zanus AI',
      },
    ],
    sections: [
      {
        eyebrow: 'The category',
        heading: 'What RFQ software is, and what it is not',
        paragraphs: [
          'A request for quotation asks a supplier for price and commercial terms on a defined set of goods or services. The software category grew up around that document. Some products help a purchasing team send the request, collect replies, and compare them. Others help the supplier understand the request and send a quotation back.',
          'Searching for “RFQ software” returns both kinds, plus CPQ suites and full source-to-pay platforms. The right one depends on which side of the email you sit on. A distributor answering thirty customer RFQs a day does not have the same problem as a buyer running a five-supplier bid.',
          'RFQ AutoPilot sits on the supplier side. It is RFQ software you install in Chrome and use where the request already lives: Gmail or Outlook on the web.',
        ],
        links: [
          {
            href: '/blog/best-rfq-software',
            label: 'How to choose RFQ software',
            note: 'A buying guide that separates procurement suites from email quoting tools.',
          },
          {
            href: '/request-for-quote-software',
            label: 'Request for quote software',
            note: 'The same product, described as request-for-quote and RFQ management software.',
          },
        ],
      },
      {
        id: 'rfq-engine',
        eyebrow: 'RFQ engine',
        heading: 'The RFQ engine inside the extension',
        paragraphs: [
          'People also search for an “RFQ engine.” In this product that means the sequence the extension runs on a message: decide whether it looks like a quote request, extract the line items and quantities, and prepare a quotation draft with your company details on it.',
          'The engine does not replace the estimator. Prices, lead times, substitutions, and anything read from a drawing stay with your team. The point of the software is to stop retyping the request into a blank document.',
        ],
        links: [
          {
            href: '/rfq-automation-software',
            label: 'RFQ automation software',
            note: 'How detection, extraction, and the quote draft fit together.',
          },
          {
            href: '/rfq-data-extraction-from-pdf',
            label: 'RFQ data extraction from PDF',
            note: 'What the workflow does with attachments.',
          },
        ],
      },
      {
        eyebrow: 'Limits',
        heading: 'Jobs this RFQ software does not take',
        paragraphs: [
          'It will not issue an RFQ to your approved vendors, score their bids, or turn the winner into a purchase order. It will not answer the phone or a website chat. It is not an ERP, a CRM, or a cost-estimating system for the shop floor.',
          'Data export is CSV and Excel, which you can load into the systems you already use. Encryption in transit and at rest is described in the product FAQs on this site as TLS 1.3 and AES-256. Email content is processed to run the workflow and is not a dataset we publish.',
        ],
      },
    ],
  },
  {
    slug: 'request-for-quote-software',
    eyebrow: 'Request for quote software',
    h1: 'Request for Quote Software',
    h1Accent: 'for inbound RFQ management',
    lede: 'Request for quote software and RFQ management software solve the same search for most sales teams: stop losing price requests in a mailbox. This page covers both terms. RFQ AutoPilot manages the inbound request, from the email to a branded quote a person reviews.',
    featuresHeading: 'How a request gets managed',
    featuresIntro:
      'RFQ management here means the inbound request has a path through detection, extraction, quoting, and export. It does not mean a purchasing module that awards suppliers.',
    stepsTitle: 'From request for quote to reviewed PDF',
    steps,
    audiencesTitle: 'Teams that outgrow a shared inbox',
    audiences: [
      {
        title: 'Shared sales mailboxes',
        body: 'Requests that land on sales@ or quotes@ are easy to bury. Detection puts the RFQ in a workflow instead of leaving it as one more unread thread.',
        href: '/rfq-email-management-tool',
        label: 'RFQ email management tool',
      },
      {
        title: 'Gmail sales teams',
        body: 'The extension is a Chrome workflow for Gmail, not a separate desktop client and not a native Outlook add-in.',
        href: '/gmail-chrome-extension-for-sales',
        label: 'Gmail Chrome extension for sales',
      },
      {
        title: 'Outlook quotation teams',
        body: 'Outlook on the web can use the same browser extension. A longer Outlook workflow page covers that path.',
        href: '/outlook-add-in-for-rfq',
        label: 'Outlook workflow for RFQs',
      },
      {
        title: 'Quote managers comparing tools',
        body: 'If “RFQ management software” in your search meant comparing vendor bids, that is a different category. The Zanus page says so plainly.',
        href: '/rfq-autopilot-vs-zanus',
        label: 'RFQ AutoPilot vs Zanus AI',
      },
    ],
    sections: [
      {
        eyebrow: 'The words',
        heading: 'Request for quote, RFQ, and RFQ management',
        paragraphs: [
          'Request for quote, request for quotation, and RFQ are the same document. Vendors then split the software label. “Request for quote software” often means the tool a seller uses to answer. “RFQ management software” often means a system that tracks every open request, who owns it, and whether a quote went out.',
          'Publishing two nearly identical pages would make them compete with each other. This page is the one we want to rank for both queries. The RFQ software page explains the wider category. The RFQ automation page explains the automated steps. All three describe one Chrome extension.',
        ],
        links: [
          {
            href: '/rfq-software',
            label: 'RFQ software',
            note: 'Category overview for supplier quote teams.',
          },
          {
            href: '/rfq-automation-software',
            label: 'RFQ automation software',
            note: 'Detection, extraction, and the quotation draft.',
          },
          {
            href: '/blog/rfq-vs-quotation',
            label: 'RFQ vs quotation',
            note: 'How the buyer’s request becomes the supplier’s quote.',
          },
        ],
      },
      {
        eyebrow: 'A managed request',
        heading: 'What “managed” looks like in RFQ AutoPilot',
        paragraphs: [
          'An unmanaged request is a thread, a PDF, and a spreadsheet someone promised to update. A managed one has the buyer’s lines in the quote builder, your commercial terms in the same document, and a PDF you can attach after review.',
          'You can export the structured data to CSV or Excel for the CRM or ERP. The extension does not pretend to be that system. Status, price, and the decision to send stay with the person who owns the account.',
        ],
        bullets: [
          'Find emails that look like requests for quote',
          'Pull line items out of the message and attachments',
          'Keep company branding and terms on the quotation',
          'Export a PDF, and CSV or Excel when another system needs the rows',
          'Leave technical and pricing approval with your team',
        ],
      },
      {
        eyebrow: 'Not included',
        heading: 'Buyer-side RFQ management lives elsewhere',
        paragraphs: [
          'If you need to invite suppliers, chase reminders, compare exclusions, and record an award, you are shopping for procurement software. RFQ AutoPilot will not do that job, and this page should not be the one you shortlist for it.',
          'Supplier-side management is the fit: a customer already sent the request, and your team owes them a clear quotation.',
        ],
        links: [
          {
            href: '/blog/best-rfq-software',
            label: 'Best RFQ software guide',
            note: 'How to tell a sourcing suite from an email quoting tool.',
          },
        ],
      },
    ],
  },
  {
    slug: 'rfq-autopilot-vs-zanus',
    eyebrow: 'RFQ AutoPilot vs Zanus AI',
    h1: 'RFQ AutoPilot vs Zanus AI',
    h1Accent: 'a factual RFQ software comparison',
    lede: 'Searches for “rfq software zanus” and “rfq software zanusai” are looking for Zanus AI (zanusai.com). This page compares that public product with RFQ AutoPilot. They overlap only where a business needs help answering a price request. They are not the same system.',
    featuresHeading: 'What RFQ AutoPilot contributes to the comparison',
    featuresIntro:
      'These are RFQ AutoPilot capabilities already stated on this site. Zanus capabilities are in the table and are taken from Zanus public pages, not from a demo we ran.',
    stepsTitle: 'How RFQ AutoPilot handles an inbound RFQ',
    steps,
    audiencesTitle: 'Which description matches your work',
    audiences: [
      {
        title: 'You quote customers from email',
        body: 'The request is already in Gmail or Outlook. You need the line items in a branded quotation. Start with RFQ AutoPilot, including the free plan.',
        href: '/rfq-software',
        label: 'RFQ software overview',
      },
      {
        title: 'You buy from several suppliers',
        body: 'You send the request, collect different file formats, and need one comparison before a person awards the business. That is the job Zanus describes for Back Office RFQ.',
        href: 'https://zanusai.com/bo/rfq.html',
        label: 'Zanus Back Office RFQ page',
      },
      {
        title: 'You want phone, chat, and email quoting',
        body: 'Zanus Quote Desk describes an AI front desk that answers those channels and prices from your list. RFQ AutoPilot does not answer calls or website chat.',
        href: 'https://zanusai.com/fo/applications/quote-desk/index.html',
        label: 'Zanus Quote Desk',
      },
      {
        title: 'You still want the automation detail',
        body: 'The automation page is the product walkthrough. This page is only the comparison.',
        href: '/rfq-automation-software',
        label: 'RFQ automation software',
      },
    ],
    comparison: {
      caption: 'RFQ AutoPilot compared with Zanus AI using public product descriptions. Not a ranking and not a score.',
      leftName: 'RFQ AutoPilot',
      rightName: 'Zanus AI',
      asOf: 'Zanus pages reviewed November 2026. Their pricing and packaging can change. Check zanusai.com before you decide.',
      rows: [
        {
          label: 'What it is',
          left: 'A Chrome extension for turning RFQ emails into reviewed quotations.',
          right: 'A broader AI platform. Public pages split Front Office (answering and quoting) from Back Office (operations, including an RFQ desk).',
        },
        {
          label: 'RFQ job it describes',
          left: 'Detect an inbound buyer request, extract the details, and draft a branded quotation.',
          right: 'Back Office: send an RFQ to approved suppliers and compare the quotes they return. Quote Desk: answer price requests from phone, chat, email, and web forms.',
        },
        {
          label: 'Who it is for',
          left: 'Suppliers, distributors, manufacturers, wholesalers, and B2B sales teams.',
          right: 'Purchasing teams comparing supplier quotes, and quote or estimate desks that price from their own list.',
        },
        {
          label: 'Where the work happens',
          left: 'In Chrome, beside Gmail or Outlook on the web.',
          right: 'In Zanus. Quote Desk says there is nothing to install. Back Office can be hosted, private, or on a unit you own.',
        },
        {
          label: 'Email',
          left: 'Built around the mailbox the request already arrived in.',
          right: 'Quote Desk says email requests, including purchase orders and RFQs, are read onto an Inbound list. We do not claim it cannot use a mailbox.',
        },
        {
          label: 'Phone and website chat',
          left: 'Not part of the extension.',
          right: 'Quote Desk and the Front Office plans describe phone and chat answering.',
        },
        {
          label: 'Who decides',
          left: 'A person reviews extraction, price, terms, and the PDF before it is sent.',
          right: 'Back Office: the software compares and a person awards. Quote Desk: quotes wait for a yes by default. Zanus also says a ceiling you set can let catalog quotes go out without that yes.',
        },
        {
          label: 'Supplier bid comparison',
          left: 'Not included.',
          right: 'Back Office describes line-by-line comparison, cited figures, exclusions, and a recorded award.',
        },
        {
          label: 'Purchase orders',
          left: 'Not included.',
          right: 'The Back Office RFQ page says a purchase order can be created in Logistics after the award.',
        },
        {
          label: 'Pricing they publish',
          left: 'Free $0, Solo $14.99/month or $149/year, Pro $29.99/month or $299/year.',
          right: 'Front Office: ANSWER $409/month plus $990 onboarding, SELL $825/month, CLOSE $1,659/month (quoting automation is listed here), SCALE custom. Per company, not per seat. The Back Office RFQ page did not list a price.',
        },
        {
          label: 'Try before you pay',
          left: 'Free plan with 30 RFQ captures a month and 10 AI credits. No credit card to start.',
          right: 'Quote Desk offers a 7-day trial on your own requests, with no credit card, according to that page.',
        },
      ],
      sources: [
        {
          href: 'https://zanusai.com/bo/rfq.html',
          label: 'Zanus Back Office: Quotes from suppliers, compared',
          note: 'Buyer-side RFQ desk: send, intake, compare, award.',
        },
        {
          href: 'https://zanusai.com/fo/applications/quote-desk/index.html',
          label: 'Zanus Quote Desk',
          note: 'Seller-side quote management across phone, chat, email, and forms.',
        },
        {
          href: 'https://zanusai.com/fo/manufacturing/ai-proposal-studio.html',
          label: 'Zanus Proposal Studio for manufacturing',
          note: 'A separate seller-side tool that reads a request and drafts a proposal.',
        },
        {
          href: 'https://zanusai.com/pages/front-office-pricing',
          label: 'Zanus Front Office pricing',
          note: 'ANSWER, SELL, CLOSE, and SCALE as published there.',
        },
        {
          href: 'https://zanusai.com/',
          label: 'Zanus AI homepage',
          note: 'How Zanus describes Front Office and Back Office.',
        },
      ],
    },
    sections: [
      {
        eyebrow: 'Short answer',
        heading: 'Same words, different jobs',
        paragraphs: [
          '“RFQ software” is on both sites. Zanus uses it for a desk that sends requests to suppliers and for front-office tools that answer inbound demand. RFQ AutoPilot uses it for one workflow: the quote request in your inbox becomes a quotation PDF after a person checks it.',
          'Choose RFQ AutoPilot when the pain is retyping customer RFQs out of Gmail or Outlook. Choose Zanus when the pain is comparing supplier quotes, running an AI phone and chat desk, or drafting proposals from a rate card inside their platform. Some companies could use both. Neither page you are reading is a reason to drop a system you already run for purchasing.',
          'We are not affiliated with Zanus, Zanus AI, or zanusai.com. Nothing here is a user count, a rating, a benchmark, or a claim about which product is faster.',
        ],
      },
      {
        eyebrow: 'How to read the prices',
        heading: 'The published prices are not a verdict',
        paragraphs: [
          'RFQ AutoPilot’s paid plans are $14.99 and $29.99 a month because the product is a quoting extension. Zanus Front Office prices are hundreds or thousands a month because those plans include phone minutes, chat, demos, email, and, on CLOSE, quoting automation. A lower price is not proof of a better RFQ tool, and a higher price is not proof of one either.',
          'We did not find a price on the public Back Office RFQ page, so the table leaves that blank rather than estimating it. Quote Desk says you pick modules and that plans are on the pricing page.',
        ],
      },
    ],
  },
];

export function getKeywordPage(slug: string) {
  const page = keywordPages.find((item) => item.slug === slug);
  if (!page) throw new Error(`Missing keyword landing content for ${slug}`);
  return page;
}
