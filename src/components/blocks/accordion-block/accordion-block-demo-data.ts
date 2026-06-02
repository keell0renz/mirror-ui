// Demo fixture data for AccordionBlock showcase — co-located per convention.

import type { AccordionGroupDef, AccordionItemDef, AccordionStatusIconState } from "./accordion-block";

// ─── FAQ items ────────────────────────────────────────────────────────────────

export const DEMO_FAQ_ITEMS: AccordionItemDef[] = [
  {
    value: "faq-1",
    label: "How do I update my account information?",
    body: "To update your account information, please log in and navigate to Settings. From there you can update your personal details, contact information, and notification preferences.",
  },
  {
    value: "faq-2",
    label: "What payment methods are accepted?",
    body: "We accept major credit and debit cards (Visa, MasterCard, American Express), as well as digital wallets including PayPal and Apple Pay.",
  },
  {
    value: "faq-3",
    label: "How do I get a refund?",
    body: "If you are not satisfied with your purchase, contact our support team within 30 days. We will review your request and process the refund as soon as possible.",
  },
  {
    value: "faq-4",
    label: "How can I track my order?",
    body: "Navigate to Order History in your account dashboard. You can also use the tracking number from your confirmation email to check real-time delivery status.",
  },
  {
    value: "faq-5",
    label: "How do I reset my password?",
    body: "Click 'Forgot password' on the login page. Enter your email address and follow the instructions sent to your inbox to set a new password.",
  },
];

// ─── Settings-checklist items (with StatusIcon states) ────────────────────────

export function makeChecklistItems(statusOverride?: AccordionStatusIconState): AccordionItemDef[] {
  const states: AccordionStatusIconState[] = statusOverride ? [statusOverride, statusOverride, statusOverride] : ["complete", "loading", "idle"];

  return [
    {
      value: "check-1",
      label: "Add products",
      statusState: states[0],
      badge: states[0] === "complete" ? "Ready" : undefined,
      badgeColor: states[0] === "complete" ? "green" : undefined,
      body: "Add and manage products in your store. Control product details, pricing, and inventory levels all in one place.",
    },
    {
      value: "check-2",
      label: "Configure payment methods",
      statusState: states[1],
      body: "Connect your payment gateway and configure accepted payment methods for your customers.",
    },
    {
      value: "check-3",
      label: "Set up shipping options",
      statusState: states[2],
      body: "Configure shipping methods, define shipping zones, and create flexible pricing rules for local and international delivery.",
    },
  ];
}

// ─── Entity-group items (two groups with labels) ──────────────────────────────

export const DEMO_ENTITY_GROUPS: AccordionGroupDef[] = [
  {
    label: "Account",
    items: [
      {
        value: "entity-1",
        label: "Corporate Accounts",
        meta: "(156 Customers)",
        body: "Manage your corporate client portfolio efficiently. Track account performance, monitor contract terms, and oversee multiple business relationships.",
      },
      {
        value: "entity-2",
        label: "Individual Accounts",
        meta: "(1,243 Accounts)",
        badge: "Draft",
        badgeColor: "gray",
        body: "Track and manage individual customer accounts. View purchase history, communication logs, and account preferences in one place.",
      },
    ],
  },
  {
    label: "Recruitment",
    items: [
      {
        value: "entity-3",
        label: "Active Positions",
        meta: "(12 Positions)",
        body: "Browse and manage all current job openings. Track application status, review candidate profiles, and coordinate with hiring managers.",
      },
      {
        value: "entity-4",
        label: "Talent Pipeline",
        meta: "(186 Candidates)",
        body: "Maintain a database of potential candidates for future opportunities. Track qualifications, experience, and interactions.",
      },
    ],
  },
];

// ─── Separated-steps items ────────────────────────────────────────────────────

export const DEMO_STEPS_ITEMS: AccordionItemDef[] = [
  {
    value: "step-web",
    label: "Web Browser",
    body: "Go to our website, click Sign Up, choose your target language, and complete registration.",
  },
  {
    value: "step-mobile",
    label: "Mobile App",
    body: "Download from the App Store or Google Play, open the app, choose your language and proficiency level, select a subscription plan, and sign in.",
  },
  {
    value: "step-tablet",
    label: "Tablet Devices",
    body: "Download the tablet version, install the app, and follow the on-screen registration steps.",
  },
  {
    value: "step-tv",
    label: "Smart TV",
    body: "Open your Smart TV app store, search for our app, install it, and launch to sign up.",
  },
];

// ─── State matrix ─────────────────────────────────────────────────────────────

export const DEMO_STATUS_STATES = ["idle", "loading", "complete", "error"] as const;
export type DemoStatusState = (typeof DEMO_STATUS_STATES)[number];

export const DEMO_STATUS_STATE_LABELS: Record<DemoStatusState, string> = {
  idle: "Idle",
  loading: "Loading (spins when open)",
  complete: "Complete",
  error: "Error",
};

export const DEMO_OPEN_STATES = ["collapsed", "expanded", "disabled"] as const;
export type DemoOpenState = (typeof DEMO_OPEN_STATES)[number];

export const DEMO_OPEN_STATE_LABELS: Record<DemoOpenState, string> = {
  collapsed: "Collapsed",
  expanded: "Expanded",
  disabled: "Disabled",
};
