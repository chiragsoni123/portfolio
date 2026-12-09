var SITE_ROOT_SERVICES = '../';   // this page is one folder below the main folder

// Builds the Services page from services-data.js.
// You normally do not need to edit this file - edit services-data.js instead.

function listItems(items) {
  return items.map(function (t) { return '<li>' + t + '</li>'; }).join('');
}

function serviceHTML(s, i) {
  var number = (i < 9 ? '0' : '') + (i + 1);
  var tools = s.tools.map(function (t) { return '<span>' + t + '</span>'; }).join('');
  return '<article class="sv" id="' + s.id + '">' +
    '<div class="sv-left">' +
      '<span class="mono sv-num">' + number + '</span>' +
      '<h3>' + s.title + '</h3>' +
      '<p class="sv-sum">' + s.summary + '</p>' +
      '<div class="sv-img"><img src="' + SITE_ROOT_SERVICES + 'images/services/' + s.image + '" alt="' + s.imageAlt + '" loading="lazy"></div>' +
    '</div>' +
    '<div class="sv-right">' +
      '<h4 class="lab">Best for</h4><p class="sv-best">' + s.bestFor + '</p>' +
      '<h4 class="lab">What is included</h4><ul class="ticks">' + listItems(s.included) + '</ul>' +
      '<h4 class="lab">What you get</h4><ul class="plain">' + listItems(s.deliverables) + '</ul>' +
      '<h4 class="lab">Tools</h4><div class="pchips">' + tools + '</div>' +
      '<a class="btn red" href="../index.html#contact">Ask about this service</a>' +
    '</div>' +
  '</article>';
}

function renderServices(elementId) {
  var cards = SERVICE_STANDARDS.items.map(function (x) {
    return '<div class="feat"><h5>' + x.title + '</h5><p>' + x.text + '</p></div>';
  }).join('');
  var steps = SERVICE_STEPS.items.map(function (x, i) {
    return '<div class="step"><b class="mono">0' + (i + 1) + '</b><h3>' + x.title + '</h3><p>' + x.text + '</p></div>';
  }).join('');
  var models = SERVICE_MODELS.items.map(function (m, i) {
    return '<div class="plan' + (i ? ' alt' : '') + '"><h3>' + m.title + '</h3><p>' + m.text + '</p><ul>' + listItems(m.points) +
      '</ul><a class="btn' + (i ? ' red' : '') + '" href="../index.html#contact">' + m.button + '</a></div>';
  }).join('');
  var index = SERVICES.map(function (s) { return '<a href="#' + s.id + '">' + s.title + '</a>'; }).join('');

  document.getElementById(elementId).innerHTML =
    '<div class="mono">Services</div>' +
    '<h2>' + SERVICES_INTRO.title + '</h2>' +
    '<p class="intro">' + SERVICES_INTRO.text + '</p>' +
    '<nav class="sv-index" aria-label="Services on this page">' + index + '</nav>' +
    SERVICES.map(serviceHTML).join('') +
    '<section class="sv-block"><h2 class="sv-h">' + SERVICE_STANDARDS.title + '</h2><div class="sv-cards">' + cards + '</div></section>' +
    '<section class="sv-block"><h2 class="sv-h">' + SERVICE_STEPS.title + '</h2><div class="sv-steps">' + steps + '</div></section>' +
    '<section class="sv-block"><h2 class="sv-h">' + SERVICE_MODELS.title + '</h2><div class="plans sv-plans">' + models + '</div></section>' +
    '<div class="pcta"><h3>Not sure which service you need?</h3><a class="btn red" href="../index.html#contact">Tell me about your project</a></div>';
}
