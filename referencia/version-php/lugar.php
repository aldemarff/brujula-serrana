<?php
require_once __DIR__ . '/inc/funciones.php';
$pdo = db();
$st = $pdo->prepare(SQL_LUGAR . ' WHERE l.codigo=? AND l.activo=1');
$st->execute([$_GET['c'] ?? '']);
$l = $st->fetch();
if (!$l) { http_response_code(404); $titulo = 'No encontrado'; include __DIR__ . '/inc/header.php';
  echo '<section class="contenedor seccion vacio">Ese lugar no existe. <a href="explorar.php">Volver a explorar</a></section>';
  include __DIR__ . '/inc/footer.php'; exit; }

$fotos = $pdo->prepare('SELECT * FROM fotos WHERE lugar_id=? ORDER BY es_portada DESC, orden');
$fotos->execute([$l['id']]); $fotos = $fotos->fetchAll();

$cerca = $pdo->prepare(SQL_LUGAR . ' WHERE l.municipio_id=? AND l.id<>? AND l.activo=1 AND l.categoria_id IN (?, 1, 2) ORDER BY RAND() LIMIT 3');
$cerca->execute([$l['mun_id'], $l['id'], $l['categoria_id']]); $cerca = $cerca->fetchAll();

[$color, $icono] = estilo_categoria($l['categoria']);
$datos = array_filter([
  'Dirección' => $l['direccion'], 'Teléfono' => $l['telefono'], 'Horario' => $l['horario'], 'Costo' => $l['costo'],
  'Entrada' => $l['entrada_gratuita'] === null ? null : ($l['entrada_gratuita'] ? 'Gratuita' : 'Con costo'),
  'Calificación Google' => $l['calificacion_google'] ? '★ ' . $l['calificacion_google'] . ($l['num_resenas'] ? ' (' . $l['num_resenas'] . ' reseñas)' : '') : null,
]);
$tiene_coord = $l['latitud'] !== null;
$precision_txt = ['exacta'=>'Ubicación exacta','aproximada'=>'Ubicación aproximada','localidad'=>'Ubicación de la localidad (aprox.)'];
$titulo = $l['nombre'];
include __DIR__ . '/inc/header.php';
?>
<section class="ficha-cabecera sierra" style="--cat:<?= $color ?>">
  <div class="contenedor">
    <p class="migas"><a href="index.php">Inicio</a> / <a href="explorar.php?m=<?= $l['mun_id'] ?>"><?= h($l['municipio']) ?></a> / <a href="explorar.php?m=<?= $l['mun_id'] ?>&cat=<?= $l['categoria_id'] ?>"><?= h($l['categoria']) ?></a></p>
    <span class="chip-cat chip-cat-grande"><?= $icono ?> <?= h($l['categoria']) ?><?= $l['subcategoria'] ? ' · ' . h($l['subcategoria']) : '' ?></span>
    <h1><?= h($l['nombre']) ?></h1>
    <p class="ficha-loc">📍 <?= h($l['localidad']) ?>, <?= h($l['municipio']) ?></p>
    <?php if ($l['por_verificar']): ?><p class="aviso">⚠️ Parte de esta información está pendiente de verificar en campo.</p><?php endif; ?>
  </div>
</section>

<section class="contenedor ficha">
  <article>
    <?php if ($fotos): ?>
      <div class="galeria">
        <?php foreach ($fotos as $f): ?>
          <figure><img src="<?= h($f['url']) ?>" alt="<?= h($f['descripcion'] ?: $l['nombre']) ?>" loading="lazy">
          <?php if ($f['credito']): ?><figcaption>Foto: <?= h($f['credito']) ?></figcaption><?php endif; ?></figure>
        <?php endforeach; ?>
      </div>
    <?php else: ?>
      <div class="galeria-vacia sierra" style="--cat:<?= $color ?>"><span><?= $icono ?></span><p>Fotos próximamente</p></div>
    <?php endif; ?>

    <h2>Acerca de</h2>
    <p class="ficha-desc"><?= nl2br(h($l['descripcion'])) ?></p>
    <?php if ($l['datos_utiles']): ?>
      <div class="tip"><strong>Datos útiles</strong><p><?= nl2br(h($l['datos_utiles'])) ?></p></div>
    <?php endif; ?>

    <?php if ($cerca): ?>
      <h2>También en <?= h($l['municipio']) ?></h2>
      <div class="grid-tarjetas grid-3"><?php foreach ($cerca as $c) echo tarjeta_lugar($c); ?></div>
    <?php endif; ?>
  </article>

  <aside class="ficha-lateral">
    <div class="caja">
      <?php if ($datos): ?>
        <dl class="datos">
          <?php foreach ($datos as $k => $v): ?><dt><?= $k ?></dt><dd><?= $k === 'Teléfono' ? '<a href="tel:' . h(preg_replace('/\D/', '', $v)) . '">' . h($v) . '</a>' : h($v) ?></dd><?php endforeach; ?>
        </dl>
      <?php else: ?><p class="sin-datos">Aún no hay datos de contacto u horario.</p><?php endif; ?>
      <?php if ($l['mapa_url']): ?><a class="boton" href="<?= h($l['mapa_url']) ?>" target="_blank" rel="noopener">Abrir en Google Maps</a><?php endif; ?>
      <?php if ($l['fotos_url'] && str_starts_with($l['fotos_url'], 'http')): ?><a class="boton boton-sec" href="<?= h($l['fotos_url']) ?>" target="_blank" rel="noopener">Ver fotos / fuente</a><?php endif; ?>
    </div>
    <?php if ($tiene_coord): ?>
      <div class="caja">
        <div id="mapa" class="mapa mapa-ficha" data-puntos='<?= h(json_encode([['lat'=>(float)$l['latitud'],'lng'=>(float)$l['longitud'],'n'=>$l['nombre'],'c'=>$l['codigo'],'col'=>$color]], JSON_UNESCAPED_UNICODE)) ?>' data-zoom="14"></div>
        <p class="nota-mapa"><?= $precision_txt[$l['precision_coord']] ?? '' ?><?= $l['fuente_coord'] ? ' · ' . h($l['fuente_coord']) : '' ?></p>
      </div>
    <?php endif; ?>
    <p class="codigo-ficha">Código de inventario: <b><?= h($l['codigo']) ?></b></p>
  </aside>
</section>
<?php include __DIR__ . '/inc/footer.php'; ?>
