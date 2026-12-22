<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Endast POST är tillåtet.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '{}', true);
if (!is_array($payload)) {
    $payload = $_POST;
}

$query = mb_strtolower(trim((string)($payload['query'] ?? '')));
$category = mb_strtolower(trim((string)($payload['category'] ?? 'alla')));
if ($category === '') {
    $category = 'alla';
}

$items = [
    [
        'id' => 1,
        'title' => 'Mjölkpaket',
        'category' => 'papper',
        'bin' => 'Pappersförpackningar',
        'instructions' => 'Skölj ur lätt, platta till och vik ihop.',
    ],
    [
        'id' => 2,
        'title' => 'Yoghurtburk i plast',
        'category' => 'plast',
        'bin' => 'Plastförpackningar',
        'instructions' => 'Skrapa ur, skölj lätt med kallt vatten och lämna locket separat om möjligt.',
    ],
    [
        'id' => 3,
        'title' => 'Syltburk i glas',
        'category' => 'glas',
        'bin' => 'Ofärgat/färgat glas (förpackningar)',
        'instructions' => 'Skölj ur. Metallock sorteras som metall.',
    ],
    [
        'id' => 4,
        'title' => 'Konservburk',
        'category' => 'metall',
        'bin' => 'Metallförpackningar',
        'instructions' => 'Skölj ur och ta bort lösa pappersetiketter om de går lätt att lossa.',
    ],
    [
        'id' => 5,
        'title' => 'Gammal laddare eller kabel',
        'category' => 'elektronik',
        'bin' => 'Elavfall / Återvinningscentral',
        'instructions' => 'Lämna på återvinningscentral eller bemannad miljöstation.',
    ],
    [
        'id' => 6,
        'title' => 'Smutsig pizzakartong',
        'category' => 'restavfall',
        'bin' => 'Restavfall',
        'instructions' => 'Kraftigt fettfläckad kartong hör hemma i restavfall; rena delar kan gå till papper.',
    ],
];

$filtered = array_values(array_filter($items, static function (array $item) use ($query, $category): bool {
    if ($category !== 'alla' && $item['category'] !== $category) {
        return false;
    }

    if ($query === '') {
        return true;
    }

    $haystack = mb_strtolower(
        $item['title'] . ' ' . $item['category'] . ' ' . $item['bin'] . ' ' . $item['instructions']
    );
    return mb_strpos($haystack, $query) !== false;
}));

echo json_encode(['items' => $filtered], JSON_UNESCAPED_UNICODE);
