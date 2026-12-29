// This file is installed and included (at the end of each page) via book.toml's additional-js.
if (typeof hs !== 'undefined') {
  // http://www.highslide.com/ref
  hs.graphicsDir = '/highslide/graphics/';
  hs.outlineType = 'rounded-white';
}

$(document).ready( function() {
  // on manuals, show other versions & current version. Harmless on other pages.
  addDocVersions();
  highlightCurrentDocVersion();
});

var currentrelease = '2.0';

function addDocVersions() {
  var parts = window.location.pathname.split('/');
  var page = parts.length > 0 ? parts[parts.length-1].slice(0,-5) : '';
  var hash = window.location.hash.slice(1);
  // Before 1.21 there was 7 manual pages, after 1.21 there are 3.
  // Link from pre-1.21 pages to post-1.21 hashes and vice versa.
  var pre121pages   = ['csv',       'journal',       'timeclock',       'timedot'       ];
  var post121hashes = ['csv-format','journal-format','timeclock-format','timedot-format'];
  var post121hashidx = post121hashes.indexOf(hash);
  var newdest7 = (post121hashidx > -1 ? pre121pages[post121hashidx] : page) + '.html';
  var newdest3 = (pre121pages.indexOf(page) > -1 ? 'hledger.html#' + page + '-format' : (page + '.html'));
  var docversions = document.getElementsByClassName('docversions')[0];
  if (docversions)
    // include just packaged versions to save screen space (keep synced with site/Makefile)
    docversions.innerHTML = '\
      <a href="/dev/' +newdest3+'">dev</a>  · \
      <a href="/2.0/'+newdest3+'">2.0</a> · \
      <a href="/1.52/'+newdest3+'">1.52</a> · \
      <a href="/1.51/'+newdest3+'">1.51</a> · \
      <a href="/1.50/'+newdest3+'">1.50</a> · \
      <a href="/1.43/'+newdest3+'">1.43</a> · \
      <a href="/1.42/'+newdest3+'">1.42</a> · \
      <a href="/1.41/'+newdest3+'">1.41</a> · \
      <a href="/1.40/'+newdest3+'">1.40</a> · \
      <a href="/1.34/'+newdest3+'">1.34</a> · \
      <a href="/1.33/'+newdest3+'">1.33</a> · \
      <a href="/1.32/'+newdest3+'">1.32</a> · \
      <a href="/1.31/'+newdest3+'">1.31</a> · \
      <a href="/1.30/'+newdest3+'">1.30</a> · \
      <a href="/1.29/'+newdest3+'">1.29</a> · \
      <a href="/1.28/'+newdest3+'">1.28</a> · \
      <a href="/1.27/'+newdest3+'">1.27</a> · \
      <a href="/1.26/'+newdest3+'">1.26</a> · \
      <a href="/1.25/'+newdest3+'">1.25</a> · \
      <a href="/1.24/'+newdest3+'">1.24</a> · \
      <a href="/1.23/'+newdest3+'">1.23</a> · \
      <a href="/1.22/'+newdest3+'">1.22</a> · \
      <a href="/1.21/'+newdest3+'">1.21</a> · \
      <a href="/1.19/'+newdest7+'">1.19</a> · \
      <a href="/1.18/'+newdest7+'">1.18</a> · \
      <a href="/1.12/'+newdest7+'">1.12</a> · \
      <a href="/1.10/'+newdest7+'">1.10</a> · \
      <a href="/1.9/' +newdest7+'">1.9</a>  · \
      <a href="/1.2/' +newdest7+'">1.2</a>  · \
      <a href="/1.0/' +newdest7+'">1.0</a>    \
    ';
}

function highlightCurrentDocVersion() {
  $('.docversions').each( function() {
    var parts = window.location.pathname.split('/');
    var dir = parts.length > 1 ? parts[parts.length-2] : '';
    // a version directory like 1.52 or 1.99.5 ($.isNumeric would reject the latter)
    var ver = /^\d+(\.\d+)+$/.test(dir) ? dir : (dir ? "dev" : currentrelease);
    $(this).find('a').each( function() {
      if ($(this).html() == ver)
        $(this).addClass('displayed');
    });
  });
}

// In command line examples, show the commands (lines beginning with "$ ", and any lines continuing them
// after a backslash) in bold, to distinguish them from their output.
document.querySelectorAll('pre > code.language-cli').forEach(function (code) {
  code.innerHTML = code.innerHTML.replace(/^\$ (.*\\\n)*.*/gm, '<b>$&</b>');
});

// Make the sidebar's group headings (draft chapters) fold/unfold when their text is clicked,
// not just when their arrow is clicked. (mdbook's own handler is on the arrow only.)
// Guarded, since this file is included twice and a doubled handler would toggle twice.
if (!window.hledgerSidebarGroupsClickable) {
  window.hledgerSidebarGroupsClickable = true;
  document.addEventListener('click', function (e) {
    var heading = e.target.closest('#mdbook-sidebar .chapter-link-wrapper > span');
    if (heading) heading.parentElement.parentElement.classList.toggle('expanded');
  });
}

// Give the current page a fold/unfold arrow in the sidebar if its headings are listed there.
// (mdbook adds one only to pages with child pages; site.css makes it hide the headings too.)
// This runs after mdbook's toc.js has added the headings.
document.addEventListener('DOMContentLoaded', function () {
  var headings = document.querySelector('#mdbook-sidebar .on-this-page');
  if (!headings) return;
  var item = headings.parentElement;
  var row = item.querySelector(':scope > .chapter-link-wrapper');
  if (!row || row.querySelector('.chapter-fold-toggle')) return;
  var arrow = document.createElement('a');
  arrow.className = 'chapter-fold-toggle';
  arrow.innerHTML = '<div>❱</div>';
  arrow.addEventListener('click', function () { item.classList.toggle('expanded'); });
  row.appendChild(arrow);
});
