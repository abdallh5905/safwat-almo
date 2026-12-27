(function () {
  var $ = function (s) { return document.querySelector(s); };

  var menu = $('.menu'), nav = $('#nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.firstElementChild.textContent = open ? 'إغلاق' : 'القائمة';
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  var count = 1, num = $('#num');
  function step(d) { count = Math.min(50, Math.max(1, count + d)); num.textContent = count; }
  $('#inc').addEventListener('click', function () { step(1); });
  $('#dec').addEventListener('click', function () { step(-1); });

  var date = $('#travelDate'), now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  $('#bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var day = new Date(date.value + 'T12:00').toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',
      { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    var text = 'السلام عليكم، أريد حجز رحلة عمرة من الرياض\n\n' +
      'نوع الرحلة: ' + $('input[name=tripType]:checked').value + '\n' +
      'موعد السفر: ' + day + '\n' +
      'عدد الأفراد: ' + count;
    window.open('https://wa.me/966540595817?text=' + encodeURIComponent(text), '_blank', 'noopener');
  });

  var zoom = $('.zoom'), big = zoom.querySelector('img');
  $('.strip').addEventListener('click', function (e) {
    var img = e.target.closest('button') && e.target.closest('button').querySelector('img');
    if (!img) return;
    big.src = img.src; big.alt = img.alt; zoom.showModal();
  });
  zoom.addEventListener('click', function (e) { if (e.target !== big) zoom.close(); });
})();
