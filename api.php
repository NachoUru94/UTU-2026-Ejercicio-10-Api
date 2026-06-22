<?php

// api.php
$payload = file_get_contents('php://input');
$input = json_decode($payload, true);

if (!is_array($input)) {
    $input = $_POST;
}

$name = isset($input['name']) ? trim($input['name']) : '';
$respuesta = [
    'mensaje' => 'Hola, ' . $name . '!'
];

header('Content-Type: application/json; charset=utf-8');
echo json_encode($respuesta);


?>