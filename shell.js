/* Shared header, footer and enquiry form for the sub-pages (prototype only; in Next.js these become layout components). */
(function () {
  var P = window.PROGRAMMES || {};
  var cur = document.body.dataset.nav || '';
  var nav = [
    ['programmes', 'Programmes', 'index.html#programmes'],
    ['how', 'How it works', 'how-it-works.html'],
    ['fees', 'Fees & scholarships', 'fees.html'],
    ['about', 'About', 'about.html']
  ];
  var top =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<div class="util"><div class="w"><a href="#">Student Login</a><a href="contact.html">Contact</a></div></div>' +
    '<header class="main"><div class="w bar" id="bar"><a class="mark" href="index.html"><b>ISBAT</b><span>Digital University</span></a>' +
    '<nav aria-label="Main">' + nav.map(function (n) {
      return '<a href="' + n[2] + '"' + (n[0] === cur ? ' aria-current="page"' : '') + '>' + n[1].replace('&', '&amp;') + '</a>';
    }).join('') + '</nav>' +
    '<a class="btn hot" href="contact.html#enquire">Apply now</a>' +
    '<button class="mbtn" aria-expanded="false" aria-controls="bar">Menu</button></div></header>';
  var foot =
    '<footer><div class="w"><div class="cols">' +
    '<div><a class="mark" href="index.html" style="padding:0"><b>ISBAT</b><span>Digital University</span></a><p style="margin-top:16px;color:var(--muted)">Online learning with real campus experience.</p><p style="margin-top:10px"><span class="tbc">address, email, phone TBC</span></p></div>' +
    '<div><h4>Programmes</h4><a href="index.html#programmes">Bachelor\'s</a><a href="index.html#programmes">Master\'s</a><a href="certificates.html">Certificates</a></div>' +
    '<div><h4>University</h4><a href="about.html">About</a><a href="about.html#accreditation">Recognition</a><a href="fees.html">Fees &amp; scholarships</a><a href="contact.html">Contact</a></div>' +
    '<div><h4>Legal</h4><a href="legal.html?p=privacy">Privacy</a><a href="legal.html?p=terms">Terms</a><a href="legal.html?p=refunds">Refunds</a><a href="legal.html?p=cookies">Cookies</a><a href="legal.html?p=academic">Academic policies</a></div>' +
    '</div><p class="cp">© ISBAT Digital University. All rights reserved.</p></div></footer>' +
    '<a class="wa" href="https://wa.me/[WHATSAPP_NUMBER]">WhatsApp us</a>';
  var t = document.getElementById('shell-top'), f = document.getElementById('shell-foot');
  if (t) t.outerHTML = top;
  if (f) f.outerHTML = foot;
  var mb = document.querySelector('.mbtn');
  if (mb) mb.addEventListener('click', function () {
    mb.setAttribute('aria-expanded', document.getElementById('bar').classList.toggle('open'));
  });

  // enquiry forms: <div data-enq data-title="..." data-button="..." data-programme="mba"></div>
  document.querySelectorAll('[data-enq]').forEach(function (el) {
    var sel = el.dataset.programme || '';
    var opts = '<option value="">Not sure yet</option>' + Object.keys(P).map(function (k) {
      return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + P[k].short + '</option>';
    }).join('') + '<option value="certificates"' + (sel === 'certificates' ? ' selected' : '') + '>Certificate programmes (when available)</option>';
    el.innerHTML =
      '<form class="enq" novalidate><h2>' + (el.dataset.title || 'Talk to an advisor') + '</h2>' +
      '<p class="sub">Free and without obligation. <span class="tbc" style="color:#F59E0B">reply time TBC</span></p>' +
      '<label for="n">Full name</label><input id="n" name="name" autocomplete="name" required>' +
      '<label for="e">Email</label><input id="e" name="email" type="email" autocomplete="email" required>' +
      '<label for="p">Phone or WhatsApp, with country code</label><input id="p" name="phone" type="tel" autocomplete="tel" required>' +
      '<label for="c">Country</label><select id="c" name="country" required><option value="">Select</option><option>Kenya</option><option>Nigeria</option><option>Ghana</option><option>Uganda</option><option>South Africa</option><option>United Arab Emirates</option><option>Brazil</option><option>Other</option></select>' +
      '<label for="g">Programme of interest</label><select id="g" name="programme">' + opts + '</select>' +
      '<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<label class="ck"><input type="checkbox" required> I agree to be contacted about my enquiry by email, phone or WhatsApp.</label>' +
      '<button class="btn hot" type="submit">' + (el.dataset.button || 'Request a call back') + '</button><p class="note" style="margin-top:14px">Review prototype: submissions are not saved or sent yet.</p></form>';
    el.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault();
      var fm = e.target;
      if (fm.website.value) return;
      if (!fm.checkValidity()) { fm.reportValidity(); return; }
      location.href = 'thank-you.html'; // prototype: the real form posts to the CRM
    });
  });
})();
