 /* ── View switcher ── */
function show(id) {
  ['landing', 'main', 'order', 'branches'].forEach(function(v) {
    document.getElementById('v-' + v).classList.toggle('active', v === id);
  });
}

/* ── Location search ── */
function searchLocation(e) {
  e.preventDefault();
  var val = document.getElementById('loc-input').value.trim();
  if (!val) return;
  window.open('https://www.google.com/maps/search/Albaik+' + encodeURIComponent(val), '_blank');
  document.getElementById('locate-dialog').classList.remove('open');
  document.getElementById('loc-input').value = '';
}

/* ── Carousel ── */
var cCurrent = 0;
var cTotal = 4;
var cTimer;

function carouselGo(idx) {
  cCurrent = ((idx % cTotal) + cTotal) % cTotal;
  
  /* RTL FIX: Tracks move into a positive layout offset during slider changes */
  document.getElementById('cTrack').style.transform =
    'translateX(' + (cCurrent * 100) + '%)';
    
  document.querySelectorAll('.c-dot').forEach(function(d, i) {
    d.classList.toggle('active', i === cCurrent);
  });
}

function carouselMove(dir) {
  carouselGo(cCurrent - dir);
  restartTimer();
}

function restartTimer() {
  clearInterval(cTimer);
  cTimer = setInterval(function() {
    carouselGo(cCurrent + 1);
  }, 4500);
}

// Initial Run
restartTimer();