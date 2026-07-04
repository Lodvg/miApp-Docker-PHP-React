# 🚀 Sistema CRUD de Usuarios - Docker + React + PHP + MariaDB

## 📌 Descripción del proyecto

Este proyecto es una aplicación web completa tipo CRUD (Crear, Leer, Actualizar y Eliminar usuarios), desarrollada como sistema full stack utilizando contenedores Docker.

Permite la gestión de usuarios mediante una API REST en PHP consumida por un frontend en React, con almacenamiento en MariaDB.

---

## 🧱 Arquitectura del sistema

```txt
React (Frontend)
      ↓ HTTP (fetch API)
PHP API REST (Backend)
      ↓ PDO / SQL
MariaDB (Base de datos)

## ⚙️ Tecnologías utilizadas
React JS
Bootstrap 5
PHP (API REST)
MariaDB
Docker
Docker Compose

## Ejecución del proyecto
docker compose up -d

## 🌐 Accesos del sistema
Frontend: http://localhost:3000
API PHP: http://192.168.1.72:8080/usuarios.php

## 🧩 Funcionalidades
Crear usuarios (POST)
Listar usuarios (GET)
Actualizar usuarios (PUT)
Eliminar usuarios (DELETE)

## 🗄️ Base de datos
Base de datos: bd_ventas
Tabla: usuarios
Campos:
id
nombre
apePaterno
apeMaterno
user
password
estado

## 📂 Estructura del proyecto
miApp-Docker-PHP-React/
├── backend/
├── frontend/
├── docker-compose.yml
└── README.md

## 👨‍💻 Autor

Proyecto académico - Desarrollo Web Full Stack 