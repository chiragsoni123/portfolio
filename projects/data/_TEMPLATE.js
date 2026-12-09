// COPY THIS FILE to start a new project. Rename it (for example my-new-app.js), edit it,
// then add its name to projects/project-list.js. Files starting with _ are ignored.
// =====================================================================
//  PROJECT: [Project name]
//  Put this project's images in:  images/projects/my-new-app/
//  Then write the image file names in the "images" part at the bottom.
// =====================================================================
PROJECTS.push({

  // ---- Basics ----------------------------------------------------
  id: 'my-new-app',               // must match this file's name and the images folder name
  title: '[Project name]',
  tag: '[Type · Tools]',             // small label above the title
  type: '[Website / Mobile app]',           // shown in the details bar
  shape: 'wide',         // 'wide' = website screenshots, 'phone' = mobile app screenshots
  link: '',                   // live site / demo / store link. Leave '' to hide the button
  linkLabel: 'Visit live site',     // text on that button

  // ---- Short texts -----------------------------------------------
  summary: '[One or two lines shown on the project cards.]',
  tagline: '[One sentence under the title on the project page.]',

  // ---- Details bar -----------------------------------------------
  role: '[Your role]',
  timeline: '[Duration]',
  status: '[Live / In progress]',

  // ---- Story -----------------------------------------------------
  overview: '[The idea, the client or audience, and the goal.]',
  challenge: '[The problem or limits you started with: budget, speed, scale.]',
  solution: '[How you solved it: your approach and decisions.]',

  // ---- Key features (copy or delete a line to change the number) --
  features: [
    { title: '[Feature 1]', text: '[What it does for the user.]' },
    { title: '[Feature 2]', text: '[What it does for the user.]' },
    { title: '[Feature 3]', text: '[What it does for the user.]' },
    { title: '[Feature 4]', text: '[What it does for the user.]' }
  ],

  // ---- Tech & setup ----------------------------------------------
  how: '[How it works behind the scenes: where data is stored, how users log in, how it is hosted.]',
  stack: ['[Tool 1]', '[Tool 2]'],

  // ---- Results ---------------------------------------------------
  stats: [
    { value: '[00]', label: '[Metric]' },
    { value: '[00]', label: '[Metric]' },
    { value: '[00]', label: '[Metric]' }
  ],
  result: '[What changed because of this project.]',

  // ---- OPTIONAL: app walkthrough (each screenshot next to its explanation) ----
  // Remove the // at the start of the lines to use it. Put the files in the images folder of this project.
  // walkthrough: [
  //   { image: '01-home.webp', title: 'Home screen', text: 'What this screen does.' },
  //   { image: '02-next.webp', title: 'Next screen', text: 'What this screen does.' }
  // ],

  // ---- Images (file names inside images/projects/my-new-app/) ----------
  images: {
    cover: '',                // e.g. 'cover.jpg'. Empty = blank frame
    screenshots: ['', '', '', '']  // e.g. ['home.png', 'login.png']. Add or remove entries freely
  }

});
