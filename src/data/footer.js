import { Facebook, Instagram, LinkedIn, XLogo } from '@/components/ui/Icons/Icons'

export const footerBlurb =
  'Experience the new age of payments with UzOFin and explore new growth opportunities to reach greater heights'

export const footerColumns = [
  {
    title: 'Products',
    links: [
      { label: 'AI Banking', href: '#' },
      { label: 'Payment', href: '#' },
      { label: 'Payout', href: '#' },
      { label: 'Merchant Onboarding', href: '#' },
      { label: 'FRM', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Cookie Policy', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
]

export const socialLinks = [
  { network: 'LinkedIn', Icon: LinkedIn, href: 'https://www.linkedin.com/company/uzofin' },
  { network: 'X', Icon: XLogo, href: 'https://x.com/uzofin' },
  { network: 'Instagram', Icon: Instagram, href: 'https://www.instagram.com/uzofin' },
  { network: 'Facebook', Icon: Facebook, href: 'https://www.facebook.com/uzofin' },
]

export const socialHandle = '/uzofin'
export const copyright = `Copyright © ${new Date().getFullYear()} UzOFin. All rights reserved`
export const locale = 'India (EN)'
