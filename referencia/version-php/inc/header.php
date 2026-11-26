<?php require_once __DIR__ . '/funciones.php';
$titulo = isset($titulo) ? $titulo . ' · ' . SITIO : SITIO;
$munis_nav = db()->query('SELECT m.id, m.nombre FROM municipios m WHERE EXISTS (SELECT 1 FROM lugares l WHERE l.municipio_id=m.id AND l.activo=1) ORDER BY m.id')->fetchAll();
?><!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= h($titulo) ?></title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">
<link rel="stylesheet" href="assets/css/estilo.css">
</head>
<body>
<header class="barra">
  <div class="contenedor barra-in">
    <a class="logo" href="index.php"><span class="logo-marca">SG</span> Sierra Gorda</a>
    <button class="menu-btn" aria-label="Abrir menú" onclick="document.body.classList.toggle('menu-abierto')">☰</button>
    <nav class="nav">
      <a href="index.php">Inicio</a>
      <?php foreach ($munis_nav as $mn): ?>
        <a href="explorar.php?m=<?= $mn['id'] ?>"><?= h($mn['nombre']) ?></a>
      <?php endforeach; ?>
      <a href="acerca.php">Acerca del proyecto</a>
      <a href="explorar.php" class="nav-cta">Explorar todo</a>
    </nav>
  </div>
</header>
<main>
