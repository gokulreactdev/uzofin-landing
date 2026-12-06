export const suiteIntro = {
  title: ['Our Intelligent', 'Financial Suite'],
  text: 'Tools That Accelerate Every Step Of Your Financial Workflow.',
}

// Listed in reading order (row by row). On desktop the even items form the
// raised right-hand column. `lines` keep the line breaks from the design on
// wide screens; smaller screens let the text wrap naturally.
export const suiteFeatures = [
  {
    id: 'ai-banking',
    title: 'AI Banking',
    tone: 'blue',
    lines: [
      'Smart, automated digital banking for',
      'businesses. Instant onboarding,',
      'intelligent insights, and real-time',
      'account operations.',
    ],
    stat: { value: 3969, label: 'Transactions per second', plus: true },
  },
  {
    id: 'payments',
    title: 'Payments',
    tone: 'yellow',
    lines: [
      'Fast, secure, and scalable',
      'payment infrastructure.',
      'Send and receive money globally',
      'with ease.',
    ],
    stat: { value: 1675, label: 'Validator nodes', plus: true },
  },
  {
    id: 'payouts',
    title: 'Payouts',
    tone: 'violet',
    lines: [
      'Bulk, automated payouts',
      'built for high-volume',
      'businesses.',
      'Reliable, trackable, and',
      'lightning-fast disbursements.',
    ],
    stat: { value: 163077581394, label: 'Total transactions', plus: true },
  },
  {
    id: 'merchant-onboarding',
    title: 'Merchant Onboarding',
    tone: 'green',
    lines: [
      'Frictionless onboarding for merchants',
      'at any scale. Automated KYC,',
      'verification, and risk assessments—',
      'done in minutes.',
    ],
    stat: { value: 100, suffix: '%', label: 'On-time merchant onboard' },
  },
]
