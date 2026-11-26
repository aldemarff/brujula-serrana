<?php
require_once __DIR__ . '/inc/funciones.php';
$pdo = db();

$m   = isset($_GET['m'])   ? (int)$_GET['m']   : 0;
$cat = isset($_GET['cat']) ? (int)$_GET['cat'] : 0;
$q   = trim($_GET['q'] ?? '');
$ordenes = ['categoria' => 'c.id, l.codigo', 'nombre' => 'l.nombre', 'calificacion' => 'l.calificacion_google IS NULL, l.calificacion_google DESC, l.num_resenas DESC', 'verificados' => 'l.por_verificar, c.id, l.codigo'];
$orden = isset($ordenes[$_GET['orden'] ?? '']) ? $_GET['orden'] : 'categoria';

$where = ['l.activo=1']; $params = [];
if ($m)   { $where[] = 'l.municipio_id=?'; $params[] = $m; }
if ($cat) { $where[] = 'l.categoria_id=?'; $params[] = $cat; }
if ($q !== '') {
    $where[] = '(l.nombre LIKE ? OR l.descripcion LIKE ? OR l.localidad LIKE ? OR l.subcategoria LIKE ?)';
    array_push($params, "%$q%", "%$q%", "%$q%", "%$q%");
}
$st = $pdo->prepare(SQL_LUGAR . ' WHERE ' . implode(' AND ', $where) . ' ORDER BY ' . $ordenes[$orden]);
$st->execute($params);
$lugares = $st->fetchAll();

$muni = null;
if ($m) { $s = $pdo->prepare('SELECT * FROM municipios WHERE id=?'); $s->execute([$m]); $muni = $s->fetch(); }

// Categorías con conteo dentro del municipio actual (para los filtros)
$sc = $pdo->prepare('SELECT c.id, c.nombre, COUNT(l.id) total FROM categorias c
  JOIN lugares l ON l.categoria_id=c.id AND l.activo=1 ' . ($m ? 'AND l.municipio_id=?' : '') . '
  GROUP BY c.id ORDER BY c.id');
$sc->execute($m ? [$m] : []);
$cats = $sc->fetchAll();

function url_filtro(array $cambios): string {
    $p = array_merge(['m' => $_GET['m'] ?? null, 'cat' => $_GET['cat'] ?? null, 'q' => $_GET['q'] ?? null, 'orden' => $_GET['orden'] ?? null], $cambios);
    return 'explorar.php?' . http_build_query(array_filter($p, fn($v) => $v !== null && $v !== '' && $v !== 0));
}

$puntos = array_values(array_filter($lugares, fn($l) => $l['latitud'] !== null));
$json_puntos = array_map(fn($p) => ['lat'=>(float)$p['latitud'],'lng'=>(float)$p['longitud'],
  'n'=>$p['nombre'],'c'=>$p['codigo'],'col'=>estilo_categoria($p['categoria'])[0]], $puntos);

$titulo = $muni ? $muni['nombre'] : 'Explorar';
include __DIR__ . '/inc/header.php';
?>
<section class="cabecera sierra">
  <div class="contenedor">
    <p class="migas"><a href="index.php">Inicio</a> / <?= $muni ? h($muni['nombre']) : 'Explorar' ?></p>
    <h1><?= $muni ? h($muni['nombre']) : 'Toda la Sierra Gorda' ?></h1>
    <?php if ($muni && $muni['lema']): ?><p class="cabecera-lema"><?= h($muni['lema']) ?></p><?php endif; ?>
  </div>
</section>

<section class="contenedor filtros">
  <form class="buscador buscador-chico" method="get">
    <?php if ($m): ?><input type="hidden" name="m" value="<?= $m ?>"><?php endif; ?>
    <?php if ($cat): ?><input type="hidden" name="cat" value="<?= $cat ?>"><?php endif; ?>
    <?php if ($orden !== 'categoria'): ?><input type="hidden" name="orden" value="<?= h($orden) ?>"><?php endif; ?>
    <input type="search" name="q" value="<?= h($q) ?>" placeholder="Buscar en <?= $muni ? h($muni['nombre']) : 'toda la región' ?>…">
    <button type="submit">Buscar</button>
  </form>
  <div class="chips">
    <a class="chip <?= !$cat ? 'activo' : '' ?>" href="<?= url_filtro(['cat' => null]) ?>">Todo</a>
    <?php foreach ($cats as $c): [$col, $ico] = estilo_categoria($c['nombre']); ?>
      <a class="chip <?= $cat == $c['id'] ? 'activo' : '' ?>" style="--cat:<?= $col ?>" href="<?= url_filtro(['cat' => $c['id']]) ?>">
        <?= $ico ?> <?= h($c['nombre']) ?> <small><?= $c['total'] ?></small></a>
    <?php endforeach; ?>
  </div>
</section>

<section class="contenedor explorar">
  <div>
    <div class="barra-filtros">
      <p class="resultado"><?= count($lugares) ?> resultado<?= count($lugares) == 1 ? '' : 's' ?><?= $q !== '' ? ' para “' . h($q) . '”' : '' ?></p>
      <form class="orden" method="get">
        <?php foreach (['m' => $m, 'cat' => $cat, 'q' => $q] as $k => $v): if ($v): ?><input type="hidden" name="<?= $k ?>" value="<?= h($v) ?>"><?php endif; endforeach; ?>
        <label for="orden">Ordenar por</label>
        <select id="orden" name="orden" onchange="this.form.submit()">
          <?php foreach (['categoria' => 'Categoría', 'nombre' => 'Nombre (A–Z)', 'calificacion' => 'Mejor calificados', 'verificados' => 'Verificados primero'] as $k => $t): ?>
            <option value="<?= $k ?>" <?= $orden === $k ? 'selected' : '' ?>><?= $t ?></option>
          <?php endforeach; ?>
        </select>
        <noscript><button>Aplicar</button></noscript>
      </form>
    </div>
    <?php if (!$lugares): ?>
      <div class="vacio">No encontramos lugares con esos filtros. <a href="<?= url_filtro(['q' => null, 'cat' => null]) ?>">Quitar filtros</a></div>
    <?php else: ?>
      <div class="grid-tarjetas"><?php foreach ($lugares as $l) echo tarjeta_lugar($l); ?></div>
    <?php endif; ?>
  </div>
  <aside class="explorar-mapa">
    <div id="mapa" class="mapa" data-puntos='<?= h(json_encode($json_puntos, JSON_UNESCAPED_UNICODE)) ?>'></div>
    <p class="nota-mapa"><?= count($puntos) ?> de <?= count($lugares) ?> con coordenadas</p>
  </aside>
</section>
<?php include __DIR__ . '/inc/footer.php'; ?>
