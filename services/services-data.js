// =====================================================================
//  SERVICES PAGE - all the text lives in this file
//  Edit the words between the quotes. To add a service, copy one { ... } block.
//  Pictures are taken from images/services/ (file name in "image").
// =====================================================================

var SERVICES_INTRO = {
  title: 'What I can do for your business',
  text: 'One person for the whole journey: I build it, host it, keep it running and help people find it. Here is exactly what each service includes.'
};

var SERVICES = [
  {
    id: 'web',
    title: 'Website and web app development',
    image: 'web-development.svg',
    imageAlt: 'Browser window showing a website layout',
    summary: 'Business websites and custom web platforms that are fast, secure and ready to grow with you.',
    bestFor: 'Businesses that need a company website, a customer portal, an admin dashboard or a full custom platform.',
    included: [
      'Responsive design that works on phones, tablets and desktops',
      'Custom build with React, Next.js, Laravel or Spring Boot, whichever suits the project',
      'User accounts, roles, dashboards and admin panels',
      'Secure login and safe handling of private files',
      'Deployment on AWS'
    ],
    deliverables: ['A working, tested website or web app', 'Admin access and hosting set up', 'Handover notes so you know how it works'],
    tools: ['React', 'Next.js', 'Laravel', 'Spring Boot', 'AWS']
  },
  {
    id: 'mobile',
    title: 'Mobile app development',
    image: 'mobile-apps.svg',
    imageAlt: 'Two smartphones showing a mobile app',
    summary: 'Working mobile apps with login, a database and file storage, built to fit a startup budget.',
    bestFor: 'Shops, startups and small teams that need an app for their staff or customers without a large budget.',
    included: [
      'Android apps with secure login and different roles, such as owner, manager and staff',
      'Database and file storage on Supabase, which keeps running costs low',
      'Billing, reports, PDF files and WhatsApp messages where your business needs them',
      'Role rules enforced in the database, not only in the app'
    ],
    deliverables: ['A tested app ready to install', 'The backend set up and connected', 'Help to put the app on the store when you are ready'],
    tools: ['Supabase', 'Login and roles', 'PDF reports', 'WhatsApp links']
  },
  {
    id: 'cloud',
    title: 'Cloud hosting and AWS setup',
    image: 'cloud-setup.svg',
    imageAlt: 'Cloud connected to servers',
    summary: 'Reliable, secure hosting for your website or app, set up once and looked after.',
    bestFor: 'Businesses with a site or app that must stay online, stay secure and keep storage costs sensible.',
    included: [
      'Servers on AWS EC2 behind a load balancer, with monitoring of activity and health',
      'Access limited to approved IP addresses through inbound rules',
      'S3 storage organised by type, with Glacier for long-term archives',
      'Snapshots and backups so the server can be restored'
    ],
    deliverables: ['A live, secured environment', 'Backups in place', 'A short guide to how everything is set up'],
    tools: ['AWS EC2', 'Load balancer', 'S3 and Glacier', 'Security groups']
  },
  {
    id: 'management',
    title: 'Website management',
    image: 'website-management.svg',
    imageAlt: 'Website dashboard with analytics and a settings gear',
    summary: 'Ongoing care for a live website, so you can focus on your business.',
    bestFor: 'Businesses with a live website and no technical team of their own.',
    included: [
      'Regular content and page updates',
      'Bug fixes and speed checks',
      'Security updates and backups',
      'Quick help when something breaks'
    ],
    deliverables: ['A site that stays up to date and healthy', 'A single person to contact for changes'],
    tools: ['Your existing website', 'Backups', 'Performance checks']
  },
  {
    id: 'social',
    title: 'Social media marketing',
    image: 'social-media-marketing.svg',
    imageAlt: 'Social media post, likes and growth chart',
    summary: 'I plan and manage your social media presence, from content and posting to campaigns, so the right people find your business and turn into customers.',
    bestFor: 'Businesses that already have a website or app and want more of the right customers to find it.',
    included: [
      'Content planning and regular posting',
      'Campaign ideas for launches, offers and events',
      'A consistent look and message across your profiles',
      'Checking what works and adjusting the plan'
    ],
    deliverables: ['A content plan you approve', 'Posts and campaigns published for you', 'A simple summary of what worked'],
    tools: ['Content calendar', 'Campaigns', 'Performance review']
  }
];

// Shown in a row of yellow cards: what you get with every project
var SERVICE_STANDARDS = {
  title: 'Included in every project',
  items: [
    { title: 'A clear scope first', text: 'You know what is being built, the timeline and the cost before work starts.' },
    { title: 'Regular demos', text: 'You see progress as it happens, so there are no surprises at the end.' },
    { title: 'Secure by default', text: 'Safe logins, private data and sensible access rules from the first day.' },
    { title: 'Handover and support', text: 'Notes on how it works, and help after launch when you need it.' }
  ]
};

// The four steps
var SERVICE_STEPS = {
  title: 'How we work together',
  items: [
    { title: 'Discuss', text: 'Tell me your goal and budget. I reply with a clear scope and timeline.' },
    { title: 'Plan', text: 'I pick the simplest setup that fits and keeps running costs low.' },
    { title: 'Build', text: 'Quick iterations with demos along the way.' },
    { title: 'Launch', text: 'Go live, hand over, and get support or marketing help afterward.' }
  ]
};

// The two ways to work together (no prices shown)
var SERVICE_MODELS = {
  title: 'Ways to work together',
  items: [
    { title: 'Project-based', text: 'Best for a new website or app with a clear scope.', points: ['Planning and scope', 'Full build and testing', 'Hosting setup', 'Support after launch'], button: 'Request an estimate' },
    { title: 'Ongoing support', text: 'Best for live sites and apps that need regular care.', points: ['Regular updates', 'Priority bug fixes', 'New features when you need them', 'Optional social media help'], button: 'Check availability' }
  ]
};
