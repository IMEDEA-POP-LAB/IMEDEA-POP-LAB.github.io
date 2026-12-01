// Home page "Lab Life" photo strip: prev/next buttons scroll the strip by one
// page of photos. Swiping, trackpad and keyboard scrolling work natively.
document.addEventListener('DOMContentLoaded', function () {
  var track = document.getElementById('home-gallery-track');
  if (!track) return;

  var buttons = document.querySelectorAll('.home-gallery-btn');

  function update() {
    var max = track.scrollWidth - track.clientWidth - 1;
    buttons.forEach(function (btn) {
      var dir = Number(btn.getAttribute('data-dir'));
      btn.disabled = dir < 0 ? track.scrollLeft <= 0 : track.scrollLeft >= max;
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var dir = Number(btn.getAttribute('data-dir'));
      track.scrollBy({ left: dir * track.clientWidth, behavior: 'smooth' });
    });
  });

  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});
