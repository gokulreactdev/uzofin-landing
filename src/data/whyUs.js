export const whyUsIntro =
  'Discover endless creativity with PromptVerse. Generate diverse content effortlessly using prompts. Stay updated with real-time trends, automate tasks, and extract insights from any document or URL. All within a sleek, futuristic design. Create more, effortlessly.'

const features = {
  dashboard: {
    title: 'Unified Dashboard',
    text: 'Manage banking, payments, and merchants in one place.',
  },
  ai: {
    title: 'AI-Driven Decisions',
    text: 'Automate approvals, verification, and financial operations.',
  },
  payOptions: {
    title: 'Multiple Pay Options',
    text: 'Give your customers the flexibility to pay with various payment options',
  },
  automation: {
    title: 'Automation At Its Finest',
    text: 'Automate your entire payment process from authorization to settlement.',
  },
  pricing: {
    title: 'Transparent Pricing',
    text: 'The flexibility to pay with various payment options like cards, wallets, etc.',
  },
  security: {
    title: 'Enterprise-Grade Security',
    text: 'Bank-level encryption and compliance.',
  },
  apis: {
    title: 'Developer-Friendly APIs',
    text: 'Build, integrate, and launch faster.',
  },
  infra: {
    title: 'Scalable Infrastructure',
    text: 'Built to handle millions of transactions as you grow.',
  },
  gateway: {
    title: 'API Payment Gateway',
    text: "Make your customers' checkout fast, simple and secure.",
  },
}

const pick = (...ids) => ids.map((id) => ({ id, ...features[id] }))

// Each row loops on its own, so the order is shuffled per row to keep
// neighbours (including the wrap-around pair) different.
export const whyUsRows = [
  {
    id: 'row-1',
    direction: 'left',
    speed: 42,
    items: pick('dashboard', 'ai', 'payOptions', 'security', 'gateway'),
  },
  {
    id: 'row-2',
    direction: 'right',
    speed: 30,
    items: pick('automation', 'pricing', 'apis', 'infra', 'dashboard'),
  },
  {
    id: 'row-3',
    direction: 'left',
    speed: 52,
    items: pick('security', 'apis', 'ai', 'gateway', 'automation', 'infra'),
  },
]
