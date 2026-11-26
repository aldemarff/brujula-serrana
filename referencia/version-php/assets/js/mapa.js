// Dibuja un mapa Leaflet en #mapa con los puntos del atributo data-puntos
(function () {
  var el = document.getElementById('mapa');
  if (!el || typeof L === 'undefined') return;
  var puntos = [];
  try { puntos = JSON.parse(el.dataset.puntos || '[]'); } catch (e) {}

  var mapa = L.map(el, { scrollWheelZoom: false }).setView([21.2, -99.47], 9);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '© OpenStreetMap'
  }).addTo(mapa);

  if (!puntos.length) return;
  // Separa en círculo los puntos que comparten coordenadas (p. ej. centro del pueblo)
  var repetidos = {};
  puntos.forEach(function (p) { var k = p.lat.toFixed(5) + ',' + p.lng.toFixed(5); (repetidos[k] = repetidos[k] || []).push(p); });
  Object.keys(repetidos).forEach(function (k) {
    var g = repetidos[k]; if (g.length < 2) return;
    g.forEach(function (p, i) { var a = 2 * Math.PI * i / g.length, r = 0.0012 + 0.00015 * g.length;
      p.lat += r * Math.sin(a); p.lng += r * Math.cos(a); });
  });
  var grupo = [];
  puntos.forEach(function (p) {
    var m = L.circleMarker([p.lat, p.lng], {
      radius: 8, color: '#fff', weight: 2, fillColor: p.col || '#b5651d', fillOpacity: 0.95
    }).addTo(mapa);
    var a = document.createElement('a');
    a.href = 'lugar.php?c=' + encodeURIComponent(p.c);
    a.textContent = p.n;
    m.bindPopup(a);
    grupo.push([p.lat, p.lng]);
  });
  if (grupo.length === 1) mapa.setView(grupo[0], parseInt(el.dataset.zoom || '13', 10));
  else mapa.fitBounds(grupo, { padding: [30, 30], maxZoom: 13 });
})();
