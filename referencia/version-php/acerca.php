<?php
require_once __DIR__ . '/inc/funciones.php';
$pdo = db();
$filas = $pdo->query(
  "SELECT m.nombre, m.prefijo, COUNT(l.id) total,
          SUM(l.por_verificar=0) verificados,
          SUM(l.latitud IS NOT NULL) con_coord,
          SUM(l.precision_coord='no_aplica') sin_ubicacion,
          SUM(EXISTS(SELECT 1 FROM fotos f WHERE f.lugar_id=l.id)) con_foto
   FROM municipios m LEFT JOIN lugares l ON l.municipio_id=m.id AND l.activo=1
   GROUP BY m.id ORDER BY total DESC")->fetchAll();
$tot = array_reduce($filas, fn($a, $f) => ['total' => $a['total'] + $f['total'], 'verificados' => $a['verificados'] + $f['verificados'], 'con_coord' => $a['con_coord'] + $f['con_coord']], ['total' => 0, 'verificados' => 0, 'con_coord' => 0]);

function medidor(string $etiqueta, int $valor, int $de, string $color): string {
    $pct = $de ? round($valor * 100 / $de) : 0;
    return '<div class="medidor"><span>' . $etiqueta . '</span><div class="medidor-barra"><span style="width:' . $pct . '%;--c:' . $color . '"></span></div><b>' . $pct . '%</b></div>';
}
$titulo = 'Acerca del proyecto';
include __DIR__ . '/inc/header.php';
?>
<section class="cabecera sierra">
  <div class="contenedor">
    <p class="migas"><a href="index.php">Inicio</a> / Acerca del proyecto</p>
    <h1>Acerca del proyecto</h1>
    <p class="cabecera-lema">Inventario turístico de la Sierra Gorda de Querétaro</p>
  </div>
</section>

<section class="contenedor seccion texto-proyecto">
  <h2>Objetivo</h2>
  <p>Reunir en una sola plataforma web los atractivos naturales, misiones, hospedaje, restaurantes, prestadores de servicios y rutas turísticas de los municipios de la Sierra Gorda, para que visitantes y operadores encuentren información clara y ordenada.</p>
  <h2>Cómo está construido</h2>
  <ul>
    <li><b>Base de datos:</b> MySQL con las tablas <i>municipios</i>, <i>categorias</i>, <i>lugares</i> y <i>fotos</i>. Cada lugar tiene un código único (por ejemplo <b>JAL-010</b> o <b>SJO-007</b>).</li>
    <li><b>Sitio web:</b> PHP con PDO para consultar la base; HTML y CSS propios; mapas con Leaflet y OpenStreetMap.</li>
    <li><b>Calidad de datos:</b> cada registro indica si está verificado y qué tan precisa es su ubicación (exacta, aproximada o de localidad).</li>
  </ul>
</section>

<section class="contenedor seccion">
  <div class="seccion-titulo"><h2>Avance del inventario</h2><p><?= $tot['total'] ?> lugares · <?= $tot['verificados'] ?> verificados · <?= $tot['con_coord'] ?> con coordenadas</p></div>
  <div class="avance">
  <?php foreach ($filas as $f): $ubicables = $f['total'] - $f['sin_ubicacion']; ?>
    <div class="avance-fila">
      <div><h3><?= h($f['nombre']) ?></h3><small><?= $f['total'] ? $f['total'] . ' lugares registrados' : 'Pendiente de iniciar' ?></small></div>
      <div>
        <?php if ($f['total']): ?>
          <?= medidor('Verificados', (int)$f['verificados'], (int)$f['total'], '#3f7d4e') ?>
          <?= medidor('Con ubicación', (int)$f['con_coord'], max(1, (int)$ubicables), '#1f8a83') ?>
          <?= medidor('Con fotos', (int)$f['con_foto'], (int)$f['total'], '#b5651d') ?>
        <?php else: ?><small>Se agregará en la siguiente etapa.</small><?php endif; ?>
      </div>
    </div>
  <?php endforeach; ?>
  </div>
</section>

<section class="contenedor seccion texto-proyecto">
  <h2>Siguientes pasos</h2>
  <ul>
    <li>Verificar en campo horarios, costos y teléfonos de los lugares marcados “Por verificar”.</li>
    <li>Tomar y registrar fotografías de cada lugar.</li>
    <li>Afinar coordenadas de los lugares que hoy usan el centro de la localidad.</li>
    <li>Completar restaurantes de Landa de Matamoros e iniciar Pinal de Amoles.</li>
  </ul>
</section>
<?php include __DIR__ . '/inc/footer.php'; ?>
