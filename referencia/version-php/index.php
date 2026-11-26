<?php
require_once __DIR__ . '/inc/funciones.php';
$pdo = db();

$municipios = $pdo->query(
  "SELECT m.*, COUNT(l.id) AS total,
          SUM(c.nombre='Natural') AS naturales, SUM(c.nombre='Misión') AS misiones,
          SUM(c.nombre='Hotelería') AS hoteles, SUM(c.nombre='Restaurante') AS restaurantes
   FROM municipios m
   LEFT JOIN lugares l ON l.municipio_id=m.id AND l.activo=1
   LEFT JOIN categorias c ON c.id=l.categoria_id
   GROUP BY m.id ORDER BY total DESC, m.id")->fetchAll();

$categorias = $pdo->query(
  "SELECT c.id, c.nombre, COUNT(l.id) AS total FROM categorias c
   LEFT JOIN lugares l ON l.categoria_id=c.id AND l.activo=1
   GROUP BY c.id HAVING total>0 ORDER BY total DESC")->fetchAll();

$totales = $pdo->query("SELECT COUNT(*) total, SUM(por_verificar=0) verificados,
   SUM(latitud IS NOT NULL) con_coord FROM lugares WHERE activo=1")->fetch();

$destacados = $pdo->query(SQL_LUGAR . " WHERE l.activo=1 AND c.nombre IN ('Natural','Misión','Otro')
   AND l.por_verificar=0 AND l.precision_coord<>'no_aplica' ORDER BY RAND() LIMIT 6")->fetchAll();

$puntos = $pdo->query(SQL_LUGAR . " WHERE l.activo=1 AND l.latitud IS NOT NULL")->fetchAll();
$json_puntos = array_map(fn($p) => ['lat'=>(float)$p['latitud'],'lng'=>(float)$p['longitud'],
  'n'=>$p['nombre'],'c'=>$p['codigo'],'col'=>estilo_categoria($p['categoria'])[0]], $puntos);

// Fondo por municipio mientras no haya imagen registrada
$fondos = ['JAL'=>'#b5651d','ARS'=>'#1f8a83','LAN'=>'#3f7d4e','SJO'=>'#6c5b9e','PIN'=>'#2f6f8f'];
include __DIR__ . '/inc/header.php';
?>
<section class="hero">
  <div class="contenedor hero-in">
    <p class="eyebrow">Querétaro · Reserva de la Biosfera</p>
    <h1>Descubre la <em>Sierra Gorda</em></h1>
    <p class="hero-sub">Misiones Patrimonio de la Humanidad, grutas, ríos turquesa y pueblos mágicos. Todo el inventario turístico en un solo lugar.</p>
    <form class="buscador" action="explorar.php" method="get">
      <input type="search" name="q" placeholder="Busca una misión, una cueva, un hotel…" aria-label="Buscar">
      <button type="submit">Buscar</button>
    </form>
    <div class="stats">
      <div><strong><?= (int)$totales['total'] ?></strong><span>lugares</span></div>
      <div><strong><?= count(array_filter($municipios, fn($m) => $m['total'] > 0)) ?></strong><span>municipios</span></div>
      <div><strong><?= (int)$totales['verificados'] ?></strong><span>verificados</span></div>
      <div><strong><?= (int)$totales['con_coord'] ?></strong><span>en el mapa</span></div>
    </div>
  </div>
</section>

<section class="contenedor seccion">
  <div class="seccion-titulo"><h2>Municipios</h2><p>Elige por dónde empezar</p></div>
  <div class="grid-municipios">
  <?php foreach ($municipios as $m): $vacio = $m['total'] == 0; ?>
    <a class="muni <?= $vacio ? 'muni-vacio' : '' ?>" href="<?= $vacio ? '#' : 'explorar.php?m=' . $m['id'] ?>"
       style="--fondo:<?= $fondos[$m['prefijo']] ?? '#7a6a55' ?>;<?= $m['imagen'] ? "background-image:url('" . h($m['imagen']) . "')" : '' ?>">
      <span class="sierra-capa sierra" aria-hidden="true"></span>
      <span class="muni-prefijo"><?= h($m['prefijo']) ?></span>
      <div class="muni-info">
        <h3><?= h($m['nombre']) ?></h3>
        <p><?= $vacio ? 'Próximamente' : h($m['lema'] ?: 'Querétaro') ?></p>
        <?php if (!$vacio): ?>
        <ul class="muni-cifras">
          <li><b><?= $m['total'] ?></b> lugares</li>
          <?php if ($m['misiones']): ?><li>⛪ <?= $m['misiones'] ?></li><?php endif; ?>
          <li>🌿 <?= (int)$m['naturales'] ?></li>
          <li>🛏️ <?= (int)$m['hoteles'] ?></li>
        </ul>
        <?php endif; ?>
      </div>
    </a>
  <?php endforeach; ?>
  </div>
</section>

<section class="contenedor seccion">
  <div class="seccion-titulo"><h2>¿Qué quieres hacer?</h2></div>
  <div class="cats">
  <?php foreach ($categorias as $c): [$col, $ico] = estilo_categoria($c['nombre']); ?>
    <a class="cat" href="explorar.php?cat=<?= $c['id'] ?>" style="--cat:<?= $col ?>">
      <span class="cat-ico"><?= $ico ?></span><span><?= h($c['nombre']) ?></span><small><?= $c['total'] ?></small>
    </a>
  <?php endforeach; ?>
  </div>
</section>

<section class="contenedor seccion">
  <div class="seccion-titulo"><h2>Imperdibles</h2><a href="explorar.php">Ver todos →</a></div>
  <div class="grid-tarjetas">
    <?php foreach ($destacados as $l) echo tarjeta_lugar($l); ?>
  </div>
</section>

<section class="contenedor seccion">
  <div class="seccion-titulo"><h2>Mapa de la región</h2><p>Solo lugares con coordenadas registradas</p></div>
  <div id="mapa" class="mapa mapa-grande" data-puntos='<?= h(json_encode($json_puntos, JSON_UNESCAPED_UNICODE)) ?>'></div>
</section>
<?php include __DIR__ . '/inc/footer.php'; ?>
