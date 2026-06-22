<?php

//leer el payload de la solicitud POST
$payload = file_get_contents('php://input');

// convierte el playoad en un array (JASON > array)
$input = json_decode($payload, true);

// si el payload no es un JSON válido, se puede usar $_POST como alternativa
if (!is_array($input)) {
    $input = $_POST;
}

// otra forma de preparar la respuesta utilizando el valor del nombre recibido en el payload o en $_POST
$respuesta = ["message" => "hola " . $input['name']];

// enviar la respuesta como JSON (definimos el formato de la respuesta como JSON)
header('Content-Type: application/json');

// devolvemos al front la respuesta en formato JSON
echo json_encode($respuesta);


?>