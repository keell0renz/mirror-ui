// Demo fixture data for DataTable showcase — co-located per convention.
// 6 datasets mirroring the source blocks (table-01…06), adapted for DataTable.col.* factories.

import type { DataTableFilterTab, DataTableStatusTone } from "./data-table";

// ─── Dataset 1: Contracts (table-01) ─────────────────────────────────────────

export type ContractRow = {
  id: string;
  company: { name: string; description: string; logo: string };
  contactPerson: {
    name: string;
    email: string;
    avatar: string;
    color: "yellow" | "blue" | "sky" | "purple" | "red" | "gray";
  };
  relationship: string;
  contract: { fileName: string; fileSize: string; period: string };
  status: { tone: DataTableStatusTone; label: string };
};

export const CONTRACTS_DATA: ContractRow[] = [
  {
    id: "1",
    company: { name: "Trello", description: "Project Management", logo: "https://alignui.com/images/major-brands/trello.svg" },
    contactPerson: { name: "Nuray Aksoy", email: "nuray@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/nuray.png", color: "red" },
    relationship: "Client-Provider",
    contract: { fileName: "trello-contract.pdf", fileSize: "1.8 MB", period: "Aug 2022 – 2024" },
    status: { tone: "completed", label: "Active" },
  },
  {
    id: "2",
    company: { name: "Loom", description: "Video Messaging", logo: "https://alignui.com/images/major-brands/loom.svg" },
    contactPerson: { name: "Ravi Patel", email: "ravi@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/ravi.png", color: "purple" },
    relationship: "Partnership Collab.",
    contract: { fileName: "loom-contract.pdf", fileSize: "1.5 MB", period: "Sep 2023 – 2024" },
    status: { tone: "completed", label: "Active" },
  },
  {
    id: "3",
    company: { name: "Monday.com", description: "Work Operation System", logo: "https://alignui.com/images/major-brands/monday.svg" },
    contactPerson: { name: "Natalia Nowak", email: "natalia@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/natalia.png", color: "sky" },
    relationship: "Vendor-Client",
    contract: { fileName: "mondaycom-contract.pdf", fileSize: "1.6 MB", period: "May 2022 – May 2023" },
    status: { tone: "completed", label: "Active" },
  },
  {
    id: "4",
    company: { name: "Zoom", description: "Video Conferencing", logo: "https://alignui.com/images/major-brands/zoom.svg" },
    contactPerson: { name: "Juma Omondi", email: "juma@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/juma.png", color: "yellow" },
    relationship: "Partnership Collab.",
    contract: { fileName: "zoom-contract.pdf", fileSize: "1.8 MB", period: "Apr 2021 – 2024" },
    status: { tone: "completed", label: "Active" },
  },
  {
    id: "5",
    company: { name: "Linear", description: "Issue Tracking", logo: "https://alignui.com/images/major-brands/linear.svg" },
    contactPerson: { name: "Lena Müller", email: "lena@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/lena.png", color: "blue" },
    relationship: "Client-Provider",
    contract: { fileName: "linear-contract.pdf", fileSize: "1.2 MB", period: "Jan 2023 – Jan 2025" },
    status: { tone: "disabled", label: "Inactive" },
  },
  {
    id: "6",
    company: { name: "Skype", description: "Video Communication", logo: "https://alignui.com/images/major-brands/skype.svg" },
    contactPerson: { name: "Wei Chen", email: "wei@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/wei.png", color: "gray" },
    relationship: "Supplier-Customer",
    contract: { fileName: "skype-contract.pdf", fileSize: "1.4 MB", period: "May 2020 – Jan 2023" },
    status: { tone: "completed", label: "Active" },
  },
  {
    id: "7",
    company: { name: "Evernote", description: "Note-taking and Organization", logo: "https://alignui.com/images/major-brands/evernote.svg" },
    contactPerson: { name: "Laura Perez", email: "laura@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/laura.png", color: "red" },
    relationship: "Vendor-Client",
    contract: { fileName: "evernote-contract.pdf", fileSize: "1.8 MB", period: "Sep 2019 – 2022" },
    status: { tone: "disabled", label: "Inactive" },
  },
];

export const CONTRACTS_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

// ─── Dataset 2: Projects with avatar groups + progress (table-02) ─────────────

export type ProjectRow = {
  id: string;
  company: { name: string; category: string; logo: string };
  description: string;
  teamMembers: { avatars: { src: string }[]; overflow?: number };
  deadline: string;
  progress: number;
};

export const PROJECTS_DATA: ProjectRow[] = [
  {
    id: "1",
    company: { name: "Spotify", category: "Music & Podcast", logo: "https://alignui.com/images/major-brands/spotify.svg" },
    description: "Spotify mobile app UX enhancements and rebranding project.",
    teamMembers: {
      avatars: [
        { src: "https://alignui.com/images/avatar/illustration/james.png" },
        { src: "https://alignui.com/images/avatar/illustration/sophia.png" },
        { src: "https://alignui.com/images/avatar/illustration/arthur.png" },
        { src: "https://alignui.com/images/avatar/illustration/emma.png" },
      ],
      overflow: 5,
    },
    deadline: "29/09/2023",
    progress: 100,
  },
  {
    id: "2",
    company: { name: "Opensea", category: "NFT Marketplace", logo: "https://alignui.com/images/major-brands/opensea.svg" },
    description: "Mobile & Desktop App Design",
    teamMembers: {
      avatars: [
        { src: "https://alignui.com/images/avatar/illustration/james.png" },
        { src: "https://alignui.com/images/avatar/illustration/sophia.png" },
        { src: "https://alignui.com/images/avatar/illustration/arthur.png" },
      ],
      overflow: 1,
    },
    deadline: "02/11/2023",
    progress: 60,
  },
  {
    id: "3",
    company: { name: "Zoom", category: "Video Conferencing", logo: "https://alignui.com/images/major-brands/zoom.svg" },
    description: "Enterprise dashboard and admin panel redesign.",
    teamMembers: {
      avatars: [{ src: "https://alignui.com/images/avatar/illustration/natalia.png" }, { src: "https://alignui.com/images/avatar/illustration/juma.png" }],
    },
    deadline: "15/12/2023",
    progress: 30,
  },
  {
    id: "4",
    company: { name: "Notion", category: "Productivity", logo: "https://alignui.com/images/major-brands/notion.svg" },
    description: "Onboarding flow redesign and component library update.",
    teamMembers: {
      avatars: [{ src: "https://alignui.com/images/avatar/illustration/emma.png" }, { src: "https://alignui.com/images/avatar/illustration/matthew.png" }],
      overflow: 2,
    },
    deadline: "20/01/2024",
    progress: 75,
  },
  {
    id: "5",
    company: { name: "Linear", category: "Issue Tracking", logo: "https://alignui.com/images/major-brands/linear.svg" },
    description: "Settings and preferences panel overhaul.",
    teamMembers: {
      avatars: [{ src: "https://alignui.com/images/avatar/illustration/lena.png" }],
    },
    deadline: "05/02/2024",
    progress: 10,
  },
];

export const PROJECTS_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

// ─── Dataset 3: Files (table-03) ─────────────────────────────────────────────

export type FileRow = {
  id: string;
  fileName: string;
  fileType: string;
  fileSize: string;
  uploadedBy: {
    name: string;
    email: string;
    avatar: string;
    color: "yellow" | "blue" | "sky" | "purple" | "red" | "gray";
  };
  uploadDate: string;
  lastUpdated: string;
};

export const FILES_DATA: FileRow[] = [
  {
    id: "1",
    fileName: "employee-contract.pdf",
    fileType: "PDF",
    fileSize: "1.2 MB",
    uploadedBy: { name: "James Brown", email: "james@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/james.png", color: "gray" },
    uploadDate: "July 15, 2023",
    lastUpdated: "July 17, 2023",
  },
  {
    id: "2",
    fileName: "project-proposal.docx",
    fileType: "DOCX",
    fileSize: "1.2 MB",
    uploadedBy: { name: "Sophia Williams", email: "sophia@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/sophia.png", color: "yellow" },
    uploadDate: "July 17, 2023",
    lastUpdated: "July 20, 2023",
  },
  {
    id: "3",
    fileName: "financial-report-q2.xlsx",
    fileType: "XLSX",
    fileSize: "2.4 MB",
    uploadedBy: { name: "Arthur Taylor", email: "arthur@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/arthur.png", color: "blue" },
    uploadDate: "July 22, 2023",
    lastUpdated: "July 24, 2023",
  },
  {
    id: "4",
    fileName: "design-presentation.pptx",
    fileType: "PPTX",
    fileSize: "3.8 MB",
    uploadedBy: { name: "Emma Wright", email: "emma@alignui.com", avatar: "https://alignui.com/images/avatar/illustration/emma.png", color: "sky" },
    uploadDate: "July 25, 2023",
    lastUpdated: "July 26, 2023",
  },
  {
    id: "5",
    fileName: "api-documentation.pdf",
    fileType: "PDF",
    fileSize: "0.9 MB",
    uploadedBy: {
      name: "Matthew Johnson",
      email: "matthew@alignui.com",
      avatar: "https://alignui.com/images/avatar/illustration/matthew.png",
      color: "purple",
    },
    uploadDate: "July 28, 2023",
    lastUpdated: "July 30, 2023",
  },
];

export const FILES_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "pdf", label: "PDF" },
  { value: "doc", label: "DOC" },
];

// ─── Dataset 4: Courses with badges + star rating (table-04) ─────────────────

export type CourseRow = {
  id: string;
  courseName: string;
  categories: { label: string; color: "blue" | "purple" | "green" | "yellow" | "orange" | "red" | "pink" | "gray" | "sky" | "teal" }[];
  overflow?: number;
  duration: string;
  instructor: { name: string; avatar: string };
  rating: number;
};

export const COURSES_DATA: CourseRow[] = [
  {
    id: "1",
    courseName: "Leadership Skills",
    categories: [
      { label: "Team", color: "blue" },
      { label: "Communication", color: "purple" },
    ],
    overflow: 4,
    duration: "3 weeks",
    instructor: { name: "Horizon Shift", avatar: "https://alignui.com/images/logo/horizon.svg" },
    rating: 4.5,
  },
  {
    id: "2",
    courseName: "Data Science Fundamentals",
    categories: [
      { label: "Data", color: "orange" },
      { label: "Analytics", color: "red" },
    ],
    overflow: 2,
    duration: "6 weeks",
    instructor: { name: "Orandis", avatar: "https://alignui.com/images/logo/orandis.svg" },
    rating: 4,
  },
  {
    id: "3",
    courseName: "Web Development Basics",
    categories: [
      { label: "Programming", color: "pink" },
      { label: "Web", color: "blue" },
    ],
    overflow: 2,
    duration: "8 weeks",
    instructor: { name: "Phoenix", avatar: "https://alignui.com/images/logo/phoenix.svg" },
    rating: 5,
  },
  {
    id: "4",
    courseName: "Digital Marketing",
    categories: [
      { label: "Marketing", color: "green" },
      { label: "Social Media", color: "purple" },
    ],
    duration: "2 weeks",
    instructor: { name: "Catalyst", avatar: "https://alignui.com/images/logo/catalyst.svg" },
    rating: 3,
  },
  {
    id: "5",
    courseName: "Graphic Design Mastery",
    categories: [
      { label: "Design", color: "yellow" },
      { label: "Creativity", color: "green" },
    ],
    overflow: 4,
    duration: "12 weeks",
    instructor: { name: "Aurora", avatar: "https://alignui.com/images/logo/aurora.svg" },
    rating: 4.5,
  },
  {
    id: "6",
    courseName: "Cybersecurity Basics",
    categories: [
      { label: "Security", color: "sky" },
      { label: "Programming", color: "pink" },
    ],
    duration: "4 weeks",
    instructor: { name: "Orandis", avatar: "https://alignui.com/images/logo/orandis.svg" },
    rating: 4,
  },
];

export const COURSES_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

// ─── Dataset 5: Payments (table-05) ──────────────────────────────────────────

export type PaymentRow = {
  id: string;
  paymentPreference: { name: string; company: string; logo: string };
  employee: {
    name: string;
    position: string;
    avatar: string;
    color: "yellow" | "blue" | "sky" | "purple" | "red" | "gray";
  };
  cardNumber: string;
  monthlySalary: number;
  status: "Paid" | "Pending" | "Unpaid";
};

export const PAYMENTS_DATA: PaymentRow[] = [
  {
    id: "1",
    paymentPreference: { name: "Visa", company: "Visa Inc.", logo: "https://alignui.com/images/banking-and-finance/visa.svg" },
    employee: { name: "Nuray Aksoy", position: "Product Manager", avatar: "https://alignui.com/images/avatar/illustration/nuray.png", color: "red" },
    cardNumber: "**** **** **** 1234",
    monthlySalary: 5550.63,
    status: "Paid",
  },
  {
    id: "2",
    paymentPreference: { name: "PayPal", company: "PayPal Holdings, Inc.", logo: "https://alignui.com/images/banking-and-finance/paypal.svg" },
    employee: { name: "James Brown", position: "Marketing Manager", avatar: "https://alignui.com/images/avatar/illustration/james.png", color: "gray" },
    cardNumber: "**** **** **** 2345",
    monthlySalary: 4420.35,
    status: "Paid",
  },
  {
    id: "3",
    paymentPreference: { name: "Mastercard", company: "Mastercard Inc.", logo: "https://alignui.com/images/banking-and-finance/mastercard.svg" },
    employee: { name: "Sophia Williams", position: "HR Assistant", avatar: "https://alignui.com/images/avatar/illustration/sophia.png", color: "yellow" },
    cardNumber: "**** **** **** 3456",
    monthlySalary: 2730.12,
    status: "Pending",
  },
  {
    id: "4",
    paymentPreference: { name: "Stripe", company: "Stripe Inc.", logo: "https://alignui.com/images/banking-and-finance/stripe.svg" },
    employee: { name: "Emma Wright", position: "Front-end Developer", avatar: "https://alignui.com/images/avatar/illustration/emma.png", color: "sky" },
    cardNumber: "**** **** **** 4567",
    monthlySalary: 3814.22,
    status: "Paid",
  },
  {
    id: "5",
    paymentPreference: { name: "Western Union", company: "Western Union Inc.", logo: "https://alignui.com/images/banking-and-finance/western-union.svg" },
    employee: {
      name: "Matthew Johnson",
      position: "Data Software Engineer",
      avatar: "https://alignui.com/images/avatar/illustration/matthew.png",
      color: "purple",
    },
    cardNumber: "**** **** **** 6780",
    monthlySalary: 4251.53,
    status: "Unpaid",
  },
  {
    id: "6",
    paymentPreference: { name: "Wise", company: "Wise Group Ltd.", logo: "https://alignui.com/images/banking-and-finance/wise.svg" },
    employee: { name: "Arthur Taylor", position: "Entrepreneur", avatar: "https://alignui.com/images/avatar/illustration/arthur.png", color: "blue" },
    cardNumber: "**** **** **** 5676",
    monthlySalary: 6441.52,
    status: "Pending",
  },
];

export const PAYMENTS_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "pending", label: "Pending" },
  { value: "unpaid", label: "Unpaid" },
];

export const PAYMENT_STATUS_MAP: Record<PaymentRow["status"], { tone: DataTableStatusTone }> = {
  Paid: { tone: "completed" },
  Pending: { tone: "pending" },
  Unpaid: { tone: "disabled" },
};

// ─── Dataset 6: Transactions with amounts (table-06) ─────────────────────────

export type TransactionRow = {
  id: string;
  date: string;
  product: string;
  clientCompany: string;
  amount: number;
};

export const TRANSACTIONS_DATA: TransactionRow[] = [
  { id: "#4170", date: "10/08/2023", product: "Notion Monthly Subscription", clientCompany: "Notion Labs Inc.", amount: -280.35 },
  { id: "#4169", date: "09/08/2023", product: "Zoom Annual Plan Renewal", clientCompany: "Zoom Video Communications", amount: -1599.0 },
  { id: "#4168", date: "08/08/2023", product: "Marketing Consultation Services", clientCompany: "Apex Financial", amount: 2301.2 },
  { id: "#4167", date: "07/08/2023", product: "Web Development Project Payment", clientCompany: "Orandis Technology", amount: -1245.35 },
  { id: "#4166", date: "06/08/2023", product: "Software License Renewal", clientCompany: "Solaris Energy", amount: 254.25 },
  { id: "#4165", date: "05/08/2023", product: "Data Analytics Training Course Fee", clientCompany: "Horizon Shift Tutoring", amount: -720.53 },
  { id: "#4164", date: "04/08/2023", product: "Employee Checkup Payments", clientCompany: "Pulse Healthcare", amount: -2123.53 },
  { id: "#4163", date: "03/08/2023", product: "Freelance Writing Services", clientCompany: "Catalyst Marketing", amount: 154.42 },
  { id: "#4162", date: "02/08/2023", product: "Project Management Consultancy", clientCompany: "Aurora Solutions", amount: 745.21 },
];

export const TRANSACTIONS_TABS: DataTableFilterTab[] = [
  { value: "all", label: "All" },
  { value: "income", label: "Income" },
  { value: "outgoing", label: "Outgoing" },
];

// ─── State matrix labels ──────────────────────────────────────────────────────

export const DEMO_STATES = ["populated", "empty", "loading", "row-selected", "sort-asc", "sort-desc"] as const;

export type DemoState = (typeof DEMO_STATES)[number];

export const DEMO_STATE_LABELS: Record<DemoState, string> = {
  populated: "Populated",
  empty: "Empty",
  loading: "Loading (skeleton)",
  "row-selected": "Row selected",
  "sort-asc": "Sort asc",
  "sort-desc": "Sort desc",
};
