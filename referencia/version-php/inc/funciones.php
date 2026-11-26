<?php
require_once __DIR__ . '/../config.php';

function db(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $pdo = new PDO(
                'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
                DB_USER, DB_PASS,
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                 PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
            );
        } catch (PDOException $e) {
            http_response_code(500);
            exit('<p style="font-family:sans-serif;padding:2rem">No se pudo conectar a la base de datos. Revisa <b>config.php</b> y que MySQL esté encendido.</p>');
        }
    }
    return $pdo;
}

// Escapar texto para HTML
function h($s): string { return htmlspecialchars((string)($s ?? ''), ENT_QUOTES, 'UTF-8'); }

// Color e ícono por categoría (clave = nombre en la tabla categorias)
function estilo_categoria(string $nombre): array {
    $mapa = [
        'Natural'                => ['#3f7d4e', '🌿'],
        'Misión'                 => ['#b5651d', '⛪'],
        'Hotelería'              => ['#2f6f8f', '🛏️'],
        'Restaurante'            => ['#c0392b', '🍽️'],
        'Prestador de servicios' => ['#6c5b9e', '🧭'],
        'Ruta turística'         => ['#1f8a83', '🥾'],
        'Otro'                   => ['#7a6a55', '📍'],
    ];
    return $mapa[$nombre] ?? ['#7a6a55', '📍'];
}

// Imagen de portada de un lugar (tabla fotos) o null
function portada(int $lugar_id): ?string {
    $st = db()->prepare('SELECT url FROM fotos WHERE lugar_id=? ORDER BY es_portada DESC, orden LIMIT 1');
    $st->execute([$lugar_id]);
    return $st->fetchColumn() ?: null;
}

function tarjeta_lugar(array $l): string {
    [$color, $icono] = estilo_categoria($l['categoria']);
    $foto = portada((int)$l['id']);
    $img = $foto
        ? '<img src="' . h($foto) . '" alt="" loading="lazy">'
        : '<span class="sin-foto" aria-hidden="true">' . $icono . '</span>';
    $rating = $l['calificacion_google'] ? '<span class="rating">★ ' . h($l['calificacion_google']) . '</span>' : '';
    $verif = $l['por_verificar'] ? '<span class="chip-verif" title="Información por verificar">Por verificar</span>' : '';
    return '<a class="tarjeta" href="lugar.php?c=' . urlencode($l['codigo']) . '" style="--cat:' . $color . '">'
        . '<div class="tarjeta-img sierra">' . $img . '<span class="chip-cat">' . $icono . ' ' . h($l['categoria']) . '</span></div>'
        . '<div class="tarjeta-cuerpo">'
        . '<h3>' . h($l['nombre']) . '</h3>'
        . '<p class="loc">' . h($l['localidad']) . ' · ' . h($l['municipio']) . '</p>'
        . '<p class="desc">' . h(mb_strimwidth((string)$l['descripcion'], 0, 130, '…')) . '</p>'
        . '<div class="tarjeta-pie">' . $rating . $verif . '<span class="codigo">' . h($l['codigo']) . '</span></div>'
        . '</div></a>';
}

const SQL_LUGAR = 'SELECT l.*, c.nombre AS categoria, m.nombre AS municipio, m.id AS mun_id
                   FROM lugares l JOIN categorias c ON c.id=l.categoria_id JOIN municipios m ON m.id=l.municipio_id';
