// Builds the project cards and the project page from the data files.
// You normally do not need to edit this file - edit the files in projects/data/ instead.

// ---------- helpers ----------
function imageUrl(p, file) { return SITE_ROOT + 'images/projects/' + p.id + '/' + file; }
function projectUrl(p) { return SITE_ROOT + 'projects/project.html?id=' + p.id; }

// A picture box: shows the image if a file name is given, otherwise a blank frame with a label.
function imageBox(cls, p, file, label) {
  var inner = file
    ? '<img src="' + SITE_ROOT + 'images/projects/' + p.id + '/' + file + '" alt="' + p.title + ' - ' + label + '" loading="lazy">'
    : label;
  return '<div' + (cls ? ' class="' + cls + '"' : '') + '>' + inner + '</div>';
}

// ---------- card in the home page carousel ----------
function carouselCardHTML(p) {
  return '<a class="pc" href="' + projectUrl(p) + '">' +
    imageBox('img', p, p.images.cover, 'Project image') +
    '<h3>' + p.title + '</h3><small>' + p.tag + '</small><br>' +
    '<span class="more">View details \u2192</span></a>';
}

// ---------- card on the Projects page ----------
function cardHTML(p) {
  return '<a class="icard" href="' + projectUrl(p) + '">' +
    imageBox('shot', p, p.images.cover, 'Project image') +
    '<div class="mono">' + p.tag + '</div><h3>' + p.title + '</h3><p>' + p.summary + '</p>' +
    '<span class="mono">View full details \u2192</span></a>';
}

function renderProjectList(elementId) {
  document.getElementById(elementId).innerHTML = PROJECTS.map(cardHTML).join('');
}

// ---------- the single project page ----------
function section(label, text) {
  return '<section class="ds"><h4 class="lab">' + label + '</h4><p class="dp">' + text + '</p></section>';
}

// One row per screen: phone picture on one side, number + title + text on the other
function walkthroughHTML(p) {
  return p.walkthrough.map(function (w, i) {
    return '<div class="wrow' + (p.shape === 'wide' ? ' wide' : '') + '">' +
      '<div class="phone"><a href="' + imageUrl(p, w.image) + '" target="_blank" rel="noopener" title="Open full size"><img src="' + imageUrl(p, w.image) + '" alt="' + p.title + ' - ' + w.title + '" loading="lazy"></a></div>' +
      '<div class="wtxt"><span class="mono">0' + (i + 1) + '</span><h3>' + w.title + '</h3><p>' + w.text + '</p></div>' +
    '</div>';
  }).join('');
}

function renderProjectDetail(elementId) {
  var box = document.getElementById(elementId);
  var id = new URLSearchParams(location.search).get('id');
  var p = PROJECTS.filter(function (x) { return x.id === id; })[0];

  if (!p) {
    box.innerHTML = '<a class="back" href="index.html">\u2190 All projects</a><h2>Project not found</h2>';
    return;
  }
  document.title = p.title + ' - Chirag Soni';
  var next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  var shots = p.images.screenshots.map(function (file, i) {
    return imageBox('', p, file, 'Screenshot ' + (i + 1));
  }).join('');

  // Screenshots: if the project has a "walkthrough", show each screen next to its explanation,
  // otherwise show the plain grid of screenshots.
  var screens = p.walkthrough
    ? '<section class="ds ds-wide"><h4 class="lab">App walkthrough</h4><div class="walk">' + walkthroughHTML(p) + '</div></section>'
    : '<section class="ds"><h4 class="lab">Screenshots</h4><div class="shots ' + p.shape + '">' + shots + '</div></section>';

  var features = p.features.map(function (f) {
    return '<div class="feat"><h5>' + f.title + '</h5><p>' + f.text + '</p></div>';
  }).join('');

  var stack = p.stack.map(function (s) { return '<span>' + s + '</span>'; }).join('');

  var stats = p.stats.map(function (s) {
    return '<div><b>' + s.value + '</b><span>' + s.label + '</span></div>';
  }).join('');

  box.innerHTML =
    '<a class="back" href="index.html">\u2190 All projects</a>' +
    '<div class="mono">' + p.tag + '</div>' +
    '<h1 class="dt">' + p.title + '</h1>' +
    '<p class="tl">' + p.tagline + '</p>' +
    (p.note ? '<p class="pnote">' + p.note + '</p>' : '') +
    (p.link ? '<a class="btn red" href="' + p.link + '" target="_blank" rel="noopener">' + p.linkLabel + '</a>' : '') +
    imageBox('cover', p, p.images.cover, 'Cover image') +
    '<dl class="meta">' +
      '<div><dt>Type</dt><dd>' + p.type + '</dd></div>' +
      '<div><dt>Role</dt><dd>' + p.role + '</dd></div>' +
      '<div><dt>Timeline</dt><dd>' + p.timeline + '</dd></div>' +
      '<div><dt>Status</dt><dd>' + p.status + '</dd></div>' +
    '</dl>' +
    section('Overview', p.overview) +
    section('The challenge', p.challenge) +
    section('The solution', p.solution) +
    '<section class="ds"><h4 class="lab">Key features</h4><div class="feats">' + features + '</div></section>' +
    screens +
    '<section class="ds"><h4 class="lab">Tech &amp; setup</h4><div><p class="dp">' + p.how + '</p><div class="pchips">' + stack + '</div></div></section>' +
    '<section class="ds"><h4 class="lab">Results</h4><div><div class="stats">' + stats + '</div><p class="dp">' + p.result + '</p></div></section>' +
    '<a class="nextp" href="project.html?id=' + next.id + '"><span class="mono">Next project</span><h3>' + next.title + ' \u2192</h3></a>' +
    '<div class="pcta"><h3>Want something like this?</h3><a class="btn red" href="../index.html#contact">Start a project</a></div>';
}

// ---------- footer year ----------
var yearBox = document.getElementById('y');
if (yearBox) yearBox.textContent = new Date().getFullYear();
