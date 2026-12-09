// =====================================================================
//  PROJECT: Happy Hour (bill management app for a gaming cafe)
//  Images are in:  images/projects/happy-hour/
// =====================================================================
PROJECTS.push({

  // ---- Basics ----------------------------------------------------
  id: 'happy-hour',
  title: 'Happy Hour',
  tag: 'Mobile · Supabase',
  type: 'Mobile app',
  shape: 'phone',
  link: '',                   // add a demo / store link here when you have one
  linkLabel: 'Watch demo',

  // ---- Short texts -----------------------------------------------
  summary: 'Billing, dues and stock for a gaming cafe: timed PS5 and pool sessions, counter sales, cash and UPI payments, and a full audit trail.',
  tagline: 'A bill management app for a gaming cafe. It times every PS5 and snooker session, adds snacks and drinks to the running bill, and keeps every payment, due and staff action on record.',

  // ---- Details bar -----------------------------------------------
  role: 'Full-stack developer',
  timeline: '3 months',
  status: 'Working app (not on Play Store yet)',

  // ---- Story -----------------------------------------------------
  overview: 'Happy Hour runs the counter of a gaming cafe from one phone. Staff start a game on a PS5 console or a pool table and the app charges by the minute, using a Day or Night rate. Snacks, cold drinks and other items can be added to the running bill, and the app produces the final bill. Payment is taken in cash or UPI and recorded, or the bill can be moved to Dues for a regular customer and collected later from a dedicated Dues tab.<br><br>The owner can see the whole month\'s revenue and every single record. An audit log shows which staff member created a bill, what was added or discarded, and which bills were voided. There are three roles: the owner has full access, the manager looks after inventory and session prices, and staff are limited to creating bills and managing dues.',
  challenge: 'A cafe that charges by the minute on several consoles and tables, sells snacks and drinks at the counter, accepts cash and UPI, and lets regular customers pay later needs every bill, payment and due recorded correctly, with a clear view of who did what.',
  solution: 'One app for the whole counter: timed game billing with day and night rates, quick counter sales with live stock, payments and dues in one place, and role-based access with an audit log so the owner can trust the numbers.',

  // ---- Key features ----------------------------------------------
  features: [
    { title: 'Time-based billing', text: 'Start a PS5 console or pool table and the clock charges per minute at the Day or Night rate. Games already running keep the rate they started on.' },
    { title: 'Running bills and counter sales', text: 'Add water, chips, snacks and food to a bill with one tap. The stock left is shown on every item.' },
    { title: 'Cash, UPI and dues', text: 'Take payment in cash or UPI, or put the bill on a customer\'s due list and collect it later from the Dues tab.' },
    { title: 'Roles and audit log', text: 'Owner, manager and staff each see only what they need. The audit log records who created a bill, what was added or discarded, and which bills were voided.' },
    { title: 'Inventory and pricing', text: 'Managers update stock levels and manage the prices of sessions and products.' },
    { title: 'Reports for the owner', text: 'Monthly revenue, every transaction, the cash drawer and day closing, all in one place.' }
  ],

  // ---- App walkthrough: one screenshot with its explanation (shown instead of the screenshot grid) ----
  walkthrough: [
    { image: '01-home.webp', title: 'Home dashboard', text: 'Today\'s sales at a glance, split into gaming, products and number of bills. Staff can start a new sale or start a game straight away, and see the games running and the bills still open.' },
    { image: '02-games.webp', title: 'Games and tables', text: 'Every PS5 console and pool table with its per-minute rate. Switch between Day and Night charging, then tap a table to put it on the clock.' },
    { image: '03-counter-sale.webp', title: 'Counter sale', text: 'Tap what the customer bought, grouped as water, snacks and food, with the stock left on every item. The total updates live, and the bill is paid by Cash, UPI or Due.' },
    { image: '04-more.webp', title: 'Owner and manager tools', text: 'Cash drawer, reports, transactions, inventory, product pricing and staff, all in one menu. The top card shows who is signed in, the expected cash and whether the day is open or closed.' },
    { image: '05-transactions.webp', title: 'Every record, searchable', text: 'All bills can be searched by bill number, customer, item or staff member, and filtered by date or by payment type: cash, UPI or due. Customer names are hidden in this screenshot.' },
    { image: '06-staff-roles.webp', title: 'Staff and roles', text: 'New staff create their own account and the owner gives them a role. The screen lists what each role can do, and the same rules are enforced in the database, not only in the app.' }
  ],

  // ---- Tech & setup ----------------------------------------------
  how: 'The app uses a Supabase backend on the free tier for login, data and storage, which keeps the running cost close to zero. Roles are enforced in the database as well as in the app, so a modified app cannot get around them. Every action that matters, such as creating, editing or voiding a bill, is written to the audit log.',
  stack: ['Supabase', 'React Native'],

  // ---- Results ---------------------------------------------------
  stats: [
    { value: '3', label: 'User roles' },
    { value: '3', label: 'Payment types: cash, UPI, due' },
    { value: '2', label: 'Rate plans: day and night' }
  ],
  result: 'Billing, dues, stock and reports now run from one app, and the owner can review every record and every staff action.',

  // ---- Images (file names inside images/projects/happy-hour/) ------
  images: {
    cover: 'cover.webp',
    screenshots: []           // not used here because "walkthrough" above shows the screenshots
  }

});
