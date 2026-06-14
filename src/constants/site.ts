export const SITE = {
  name: 'Minar',
  tagline: 'Business Automation Agency',
  email: 'hello@minar.agency',
  whatsapp: '+8801996-259421',
  whatsappLink: 'https://wa.me/8801996259421',
}

export const NAV_LINKS = [
  { label: 'Work',     href: '/case-studies' },
  { label: 'Services', href: '/services' },
  { label: 'Contact',  href: '/contact' },
]

export const SERVICES = [
  '01  Custom Business Management Systems',
  '02  AI Automation for Repetitive Tasks',
  '03  WhatsApp AI Agents',
  '04  Analytics and Reporting Dashboards',
  '05  Mobile Applications',
  '06  AI Document Generation',
]

export const CASE_STUDIES = [
  {
    slug: 'restaurant-inventory',
    industry: 'Restaurant',
    color: '#F59E0B',
    problem: 'Inventory tracked in notebooks, orders lost in WhatsApp groups',
    built: 'Full order and inventory management system with AI alerts',
    result: '28% less food waste',
    resultNumber: 28,
    resultLabel: 'reduction in food waste',
    client: 'Restaurant chain, Dhaka',
    quote: 'We stopped losing money we did not even know we were losing.',
    name: 'Karim Hassan',
    role: 'Owner',
    systems: [
      'Order management dashboard',
      'Inventory with auto-reorder alerts',
      'Daily waste tracking report',
      'WhatsApp order bot',
    ],
  },
  {
    slug: 'clinic-appointments',
    industry: 'Hospital',
    color: '#10B981',
    problem: 'Double bookings, paper records, and manual billing taking hours daily',
    built: 'Patient management and automated billing system with appointment bot',
    result: '40% fewer no-shows',
    resultNumber: 40,
    resultLabel: 'reduction in no-shows',
    client: 'Diagnostic clinic, Chattogram',
    quote: 'Billing used to take my staff three hours. Now it takes twenty minutes.',
    name: 'Dr. Nadia Islam',
    role: 'Clinic Director',
    systems: [
      'Patient registration and records',
      'Appointment scheduling system',
      'Automated billing and invoicing',
      'WhatsApp appointment reminder bot',
    ],
  },
  {
    slug: 'ngo-donor-management',
    industry: 'NGO',
    color: '#6366F1',
    problem: 'Donor data in spreadsheets, volunteer tracking through email',
    built: 'Donor CRM and volunteer coordination platform',
    result: '3x faster reporting',
    resultNumber: 3,
    resultLabel: 'times faster impact reporting',
    client: 'Non-profit organization, Sylhet',
    quote: 'Our quarterly report used to take two weeks. Now it generates itself.',
    name: 'Sara Ahmed',
    role: 'Executive Director',
    systems: [
      'Donor management CRM',
      'Volunteer coordination dashboard',
      'Automated impact reports',
      'Grant tracking system',
    ],
  },
]

export const ANIMATION = {
  fadeUp: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.4 },
  },
}
