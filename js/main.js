(function () {
  var EMAIL = 'boagardenstudio@gmail.com';
  var PRIVACY = 'Your details are used to respond to your enquiry or arrange your order. Contact BOA Garden to request correction or deletion.';

  document.addEventListener('click', function (e) {
    var t = e.target;
    // close dropdown after picking an option
    var choice = t.closest('.programme-options a');
    if (choice) { var picker = choice.closest('details'); if (picker) picker.open = false; }
    // mobile menu
    var toggle = t.closest('.mobile-toggle');
    if (toggle) {
      var nav = document.querySelector('.nav-links');
      var open = nav.classList.toggle('mobile-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      return;
    }
    // close open dropdowns when clicking elsewhere
    document.querySelectorAll('details.navigation-picker[open]').forEach(function (d) {
      if (!d.contains(t)) d.open = false;
    });
    if (t.closest('[data-pe-unavailable="1"]')) { e.preventDefault(); alert('This link will be added soon.'); return; }
    if (t.closest('[data-pe-privacy]')) { e.preventDefault(); alert(PRIVACY); }
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form.matches('.enquiry-form')) return;
    e.preventDefault();
    var lines = Array.from(new FormData(form))
      .filter(function (p) { return p[0] !== 'website' && p[0] !== 'consent'; })
      .map(function (p) { return p[0] + ': ' + p[1]; }).join('\n');
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('BOA Garden enquiry') + '&body=' + encodeURIComponent(lines);
    var note = form.querySelector('[data-pe-form-note]');
    if (note) note.textContent = 'Your email app opens with the enquiry. Press Send there to deliver it.';
  });
})();
