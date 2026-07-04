<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once "db.php";

$method = $_SERVER['REQUEST_METHOD'];

$data = json_decode(file_get_contents("php://input"), true);

try {

    // =========================
    // GET - LISTAR USUARIOS
    // =========================
    if ($method == "GET") {

        $stmt = $conn->prepare("SELECT id, nombre, apePaterno, apeMaterno, user, estado FROM usuarios");
        $stmt->execute();

        $usuarios = $stmt->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            "status" => "success",
            "data" => $usuarios
        ]);
    }

    // =========================
    // POST - CREAR USUARIO
    // =========================
    else if ($method == "POST") {

        $nombre = $data["nombre"];
        $apePaterno = $data["apePaterno"];
        $apeMaterno = $data["apeMaterno"];
        $user = $data["user"];
        $password = password_hash($data["password"], PASSWORD_DEFAULT);
        $estado = $data["estado"] ?? 1;

        $stmt = $conn->prepare("
            INSERT INTO usuarios (nombre, apePaterno, apeMaterno, user, password, estado)
            VALUES (:nombre, :apePaterno, :apeMaterno, :user, :password, :estado)
        ");

        $stmt->execute([
            ":nombre" => $nombre,
            ":apePaterno" => $apePaterno,
            ":apeMaterno" => $apeMaterno,
            ":user" => $user,
            ":password" => $password,
            ":estado" => $estado
        ]);

        echo json_encode([
            "status" => "success",
            "message" => "Usuario creado"
        ]);
    }

    // =========================
    // PUT - ACTUALIZAR USUARIO
    // =========================
    else if ($method == "PUT") {

        $id = $data["id"];

        $stmt = $conn->prepare("
            UPDATE usuarios 
            SET nombre=:nombre,
                apePaterno=:apePaterno,
                apeMaterno=:apeMaterno,
                user=:user,
                estado=:estado
            WHERE id=:id
        ");

        $stmt->execute([
            ":nombre" => $data["nombre"],
            ":apePaterno" => $data["apePaterno"],
            ":apeMaterno" => $data["apeMaterno"],
            ":user" => $data["user"],
            ":estado" => $data["estado"],
            ":id" => $id
        ]);

        echo json_encode([
            "status" => "success",
            "message" => "Usuario actualizado"
        ]);
    }

    // =========================
    // DELETE - ELIMINAR USUARIO
    // =========================
    else if ($method == "DELETE") {

        $id = $data["id"];

        $stmt = $conn->prepare("DELETE FROM usuarios WHERE id=:id");
        $stmt->execute([":id" => $id]);

        echo json_encode([
            "status" => "success",
            "message" => "Usuario eliminado"
        ]);
    }

    else {
        echo json_encode([
            "status" => "error",
            "message" => "Método no permitido"
        ]);
    }

} catch (Exception $e) {
    echo json_encode([
        "status" => "error",
        "message" => $e->getMessage()
    ]);
}
?>