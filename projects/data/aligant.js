// =====================================================================
//  PROJECT: Aligant (confidential multi-organisation web platform)
//  Images are in:  images/projects/aligant/
//  The client and the product are confidential, so the screens are anonymised recreations.
// =====================================================================
PROJECTS.push({

  // ---- Basics ----------------------------------------------------
  id: 'aligant',
  title: 'Aligant',
  tag: 'Web · React · Laravel',
  type: 'Web platform',
  shape: 'wide',              // wide screenshots (browser style)
  link: '',                   // confidential, so there is no public link
  linkLabel: 'Visit website',
  note: 'This is a confidential client project. The screens below are anonymised recreations that show the real features without the real interface, name or data.',

  // ---- Short texts -----------------------------------------------
  summary: 'A confidential multi-organisation platform where teams store private files, run a simulator with prepaid tokens and sign agreements through DocuSign.',
  tagline: 'A large multi-user web platform built with React and Laravel 12. Organisations keep confidential files, run a browser simulator on them with purchased tokens, and review their results together.',

  // ---- Details bar -----------------------------------------------
  role: 'Full-stack developer',
  timeline: '8 months',
  status: 'Live (client project)',

  // ---- Story -----------------------------------------------------
  overview: 'Aligant is a multi-user website built with React on the front end and Laravel 12 on the back end. Login, the database and everything behind them are built and managed by hand in Laravel, and AWS S3 stores the files. The platform looks after users\' confidential files and gives them a simulator to run on that data. Runs are paid for with tokens that an organisation buys.<br><br>Users can create an organisation or join one, and see the data and results of their own organisation. Agreements are created through an integrated DocuSign flow. Only organisation email addresses are allowed to register, not regular personal ones. It is a very large and confidential project, so the website link cannot be shown.',
  challenge: 'Several organisations share one platform, and each must see only its own confidential files and results. Access has to be limited to organisation emails, usage has to be paid for with tokens, and agreements have to be signed and kept on record.',
  solution: 'A React app on a Laravel 12 API with hand-built authentication and database, organisation accounts and roles, private file storage in AWS S3, a token system that meters simulator runs, and a DocuSign integration for agreements.',

  // ---- Key features ----------------------------------------------
  features: [
    { title: 'Organisation accounts', text: 'Users create or join an organisation, and see the data and results of that organisation.' },
    { title: 'Organisation emails only', text: 'Sign-up accepts organisation email addresses and blocks regular personal ones.' },
    { title: 'Private file storage', text: 'Confidential files are stored in AWS S3 and kept separate for each organisation.' },
    { title: 'Browser simulator', text: 'Users run the simulator on their uploaded files and keep a history of every run and its result.' },
    { title: 'Token-based usage', text: 'An organisation buys tokens, and its members spend them on runs. A free trial token can be added automatically.' },
    { title: 'DocuSign agreements', text: 'Agreements are created, signed and stored through the DocuSign integration.' }
  ],

  // ---- App walkthrough ---------------------------------------------
  walkthrough: [
    { image: '01-dashboard.webp', title: 'Dashboard', text: 'A welcome area with quick actions to upload files, start a run and open results, the most recent runs with their status, and an overview of the account and its tokens.' },
    { image: '02-files.webp', title: 'File upload', text: 'Members upload their files here. A storage meter shows how much of the organisation\'s space is used, and short guides explain how the files should be named and prepared.' },
    { image: '03-tokens-agreement.webp', title: 'Tokens and signed agreements', text: 'Organisations get tokens through an agreement that is signed in DocuSign. The signed agreement can be viewed and downloaded from the platform. The wording shown here is sample text.' },
    { image: '04-results.webp', title: 'Run history and results', text: 'Every run with its job number, type, date, settings, size and status. Results can be opened or downloaded, and the list can be searched and filtered.' }
  ],

  // ---- Tech & setup ----------------------------------------------
  how: 'The front end is a React app that talks to a Laravel 12 API. Authentication, the database and the business rules are built and managed manually in Laravel, not with a hosted backend service. Files are kept in AWS S3, and DocuSign handles agreement signing.',
  stack: ['React', 'Laravel 12', 'AWS S3', 'DocuSign', 'MySQL'],

  // ---- Results ---------------------------------------------------
  stats: [
    { value: '5', label: 'Main areas: dashboard, tokens, files, simulator, results' },
    { value: '3', label: 'Core pieces: React, Laravel 12, AWS S3' },
    { value: '1', label: 'DocuSign flow for signed agreements' }
  ],
  result: 'Organisations get one secure place to store their files, run the simulator, track every result and handle their agreements, with access limited to verified organisation members.',

  // ---- Images (file names inside images/projects/aligant/) ----------
  images: {
    cover: 'cover.webp',
    screenshots: []
  }

});
