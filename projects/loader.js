// Loads every file listed in project-list.js. You do not need to edit this file.
(function () {
  var base = document.currentScript.src.replace(/loader\.js.*$/, '');   // .../projects/
  window.SITE_ROOT = base.replace(/projects\/$/, '');                  // main folder of the site
  window.PROJECTS = [];
  PROJECT_FILES.forEach(function (name) {
    document.write('<script src="' + base + 'data/' + name + '.js"><\/script>');
  });
})();
