<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$file = __DIR__ . '/highscores.json';

function readScores() {
    global $file;
    if (!file_exists($file)) {
        return [];
    }
    $content = file_get_contents($file);
    return $content ? json_decode($content, true) : [];
}

function writeScores($scores) {
    global $file;
    file_put_contents($file, json_encode($scores));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode(readScores());
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input || !isset($input['name']) || !isset($input['score'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid input']);
        exit;
    }
    
    $name = substr(trim($input['name']), 0, 15);
    $score = intval($input['score']);
    
    if ($name === '') {
        $name = 'Anonymous';
    }
    
    $scores = readScores();
    $scores[] = [
        'name' => $name,
        'score' => $score,
        'date' => date('d.m.Y')
    ];
    
    usort($scores, function($a, $b) {
        return $b['score'] - $a['score'];
    });
    
    $scores = array_slice($scores, 0, 10);
    
    writeScores($scores);
    
    echo json_encode($scores);
    exit;
}
