// Home page photo mosaic: show 5 random photos from the gallery on each visit.
// All photos are in the page; this script picks which 5 are visible and which
// one is shown large. Without JavaScript the first 5 photos are shown.
document.addEventListener('DOMContentLoaded', function () {
  var mosaic = document.getElementById('home-mosaic');
  if (!mosaic) return;

  var items = Array.prototype.slice.call(mosaic.querySelectorAll('.home-mosaic-item'));

  // Fisher-Yates shuffle
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = items[i]; items[i] = items[j]; items[j] = tmp;
  }

  items.slice(0, 5).forEach(function (item, index) {
    item.classList.add('is-shown');
    if (index === 0) item.classList.add('is-large');
    mosaic.insertBefore(item, mosaic.children[index]); // keep the large photo first
  });

  mosaic.classList.add('is-ready');
});
