<?php
require_once "db.php";

$password = password_hash("123456", PASSWORD_DEFAULT);

$stmt = $conn->prepare("
INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado)
VALUES ('Juan', 'Perez', 'Lopez', 'juan1', :password, 1)
");

$stmt->execute([
    ":password" => $password
]);

echo "Usuario insertado";
?>