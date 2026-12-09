// =====================================================================
//  PROJECT: Girvi Manager (loan ledger app for a jewellery shop)
//  Images are in:  images/projects/girvi-manager/
//  Customer names, the shop code and the email are hidden in the screenshots.
// =====================================================================
PROJECTS.push({

  // ---- Basics ----------------------------------------------------
  id: 'girvi-manager',
  title: 'Girvi Manager',
  tag: 'Mobile · Supabase',
  type: 'Mobile app',
  shape: 'phone',
  link: '',                   // add a demo / store link here when you have one
  linkLabel: 'Watch demo',

  // ---- Short texts -----------------------------------------------
  summary: 'A girvi (loan against gold and silver) ledger for a local jewellery shop, with automatic interest, WhatsApp reminders and PDF reports.',
  tagline: 'A ledger app for a jewellery shop that lends against gold and silver. It records every girvi, calculates the interest over time, reminds customers on WhatsApp and creates PDF reports.',

  // ---- Details bar -----------------------------------------------
  role: 'Full-stack developer',
  timeline: '3 months',
  status: 'Working app (not on Play Store yet)',

  // ---- Story -----------------------------------------------------
  overview: 'Girvi Manager is a ledger for a local jewellery shop that lends money against gold and silver (girvi). The owner creates the shop in the app and shares a store code, and staff join the shop with that code. Every member can see the outstanding amount of each customer and the revenue of the month.<br><br>A new girvi is recorded with the item, its type (gold or silver), the estimated price, the loan amount, the period the customer wants, and where the item is kept, such as home or a locker number. The interest is calculated automatically as time passes. A loan can be settled, topped up with more amount, or paid in monthly payments. A reminder button writes a WhatsApp message with the customer\'s loan details and sends it straight to the number saved for them. The app can also create a PDF for one loan and a summary PDF for any month.',
  challenge: 'A shop that lends against jewellery has to remember every item, who it belongs to, where it is kept, how much interest has built up and when a customer should be reminded. Doing this by hand makes mistakes easy and reminders slow.',
  solution: 'One shared ledger for the whole shop: every loan with its item details and storage place, interest worked out by the app, reminders sent through WhatsApp in one tap, and PDF records for each loan and each month.',

  // ---- Key features ----------------------------------------------
  features: [
    { title: 'Complete girvi record', text: 'Item, gold or silver, estimated price, loan amount, loan period and where the item is kept, such as home or a locker number.' },
    { title: 'Automatic interest', text: 'Interest is calculated on the time that has passed, with simple and compound methods to choose from.' },
    { title: 'Settle, top up, monthly payments', text: 'Close a loan, add more amount when the customer needs it, or record monthly payments.' },
    { title: 'WhatsApp reminders', text: 'One tap creates a message with the customer\'s ongoing loan details and sends it to the number they provided.' },
    { title: 'PDF reports', text: 'A PDF for a single loan, and a summary PDF for any month, ready to print or share.' },
    { title: 'Shop and staff access', text: 'The owner creates the shop and shares a code. Staff join with it, and all members see outstanding amounts and the month\'s revenue. An app lock with biometrics protects the ledger.' }
  ],

  // ---- App walkthrough ---------------------------------------------
  walkthrough: [
    { image: '01-dashboard.webp', title: 'Dashboard', text: 'The total money lent out, the gold and silver currently held, what was collected this month, overdue pledges that need a reminder call, and loans that compounded automatically. Quick buttons start a new pledge or add a customer.' },
    { image: '02-pledges.webp', title: 'Pledges and loans', text: 'Every loan in one searchable list with filters for Active, Overdue, Compounded and Closed. Each card shows the principal, the interest due and the settlement amount, plus the rate and how long the loan has run.' },
    { image: '03-customers.webp', title: 'Customers', text: 'The KYC record of every customer with their outstanding amount and a Call button. Customer names are hidden in this screenshot.' },
    { image: '04-calculator.webp', title: 'Interest calculator', text: 'Quote a loan before giving it: enter the amount, the monthly rate and the dates, then compare daily pro-rata simple, monthly simple, monthly compound, quarterly compound and annual compound interest.' },
    { image: '05-settings.webp', title: 'Settings, store code and reports', text: 'The store code lets staff join the same ledger. From here the owner opens business reports (charts, money position, print or share as PDF) and receipts, and turns on the app lock with biometrics. The code and email are hidden in this screenshot.' }
  ],

  // ---- Tech & setup ----------------------------------------------
  how: 'The app uses a Supabase backend on the free tier for login, shop and staff accounts, and data. Each shop has its own ledger, and staff can only join with the shop code. PDFs are generated for each loan and for each month, and reminders open WhatsApp with the message already written.',
  stack: ['Supabase', 'React Native'],

  // ---- Results ---------------------------------------------------
  stats: [
    { value: '5', label: 'Interest methods' },
    { value: '2', label: 'Metals tracked: gold and silver' },
    { value: '2', label: 'PDF reports: per loan and per month' }
  ],
  result: 'The whole girvi ledger, interest, reminders and reports now live in one app that the owner and staff can use from their phones.',

  // ---- Images (file names inside images/projects/girvi-manager/) ----
  images: {
    cover: 'cover.webp',
    screenshots: []           // not used here because "walkthrough" above shows the screenshots
  }

});
