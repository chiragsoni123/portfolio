PORTFOLIO SITE - HOW IT IS ORGANISED
Open index.html (double-click) to see the site. No install needed.

index.html            Home page
css/style.css         Colours (top of file) + home page styles + footer
css/projects.css      Styles for the Projects pages
js/menu.js            Opens/closes the Menu button on phones and tablets
js/whatsapp.js        WhatsApp number + button (change the number in the first lines)
js/home.js            Home page scripts: your email, services list, carousel, contact form
resume/               Your resume PDF. Replace YourName-Resume.pdf (keep the same file name)
images/services/      The 5 pictures in the Services list (replace with your photos)
images/projects/      One folder per project: put that project's images here
projects/index.html   The "All projects" page
projects/project.html The single project page (one template for every project)
projects/project-list.js   List of projects (add a name here to add a project)
projects/data/        One file per project: all its text + image file names
projects/render.js, loader.js   Build the pages from the data files (no need to edit)

TO EDIT A PROJECT   Open projects/data/<name>.js, change the text, put images in
                    images/projects/<name>/ and write their file names in the file.
TO ADD A PROJECT    1) Copy projects/data/_TEMPLATE.js to projects/data/my-app.js and edit it
                    2) Make the folder images/projects/my-app/ for its pictures
                    3) Add 'my-app' to the list in projects/project-list.js
TO CHANGE CHIRAG SONI Search for "Chirag Soni" / "CHIRAG SONI" in the html files.
TO CHANGE EMAIL     js/home.js, first line.

WALKTHROUGH         A project can show each screenshot next to its explanation. See the "walkthrough" part
                    in projects/data/happy-hour.js and copy it.
The screenshots of Happy Hour and Girvi Manager have customer names, the shop code and an email blurred on purpose.
The Aligant screens are anonymised recreations (new design, sample text, brand name blurred). The AWS screenshots have IDs, IPs, names and account numbers blurred.
Tap or click a walkthrough picture to open it full size.

SERVICES PAGE       services/index.html is built from services/services-data.js. Edit the text in that file.
                    Pictures come from images/services/. css/services.css has its styles.
