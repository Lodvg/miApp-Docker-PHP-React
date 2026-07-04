import { useEffect, useState } from "react";

const API_URL = "http://192.168.1.72:8080/usuarios.php";

function App() {
  const [usuarios, setUsuarios] = useState([]);

  const [form, setForm] = useState({
    id: null,
    nombre: "",
    apePaterno: "",
    apeMaterno: "",
    user: "",
    password: "",
    estado: 1,
  });

  // =====================
  // GET - LISTAR
  // =====================
  const listarUsuarios = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setUsuarios(data.data || []);
  };

  useEffect(() => {
    listarUsuarios();
  }, []);

  // =====================
  // INPUTS
  // =====================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // =====================
  // POST / PUT
  // =====================
  const guardarUsuario = async () => {
    const metodo = form.id ? "PUT" : "POST";

    await fetch(API_URL, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    limpiarForm();
    listarUsuarios();
  };

  // =====================
  // EDITAR (IMPORTANTE FIX)
  // =====================
  const editar = (u) => {
    setForm({
      id: u.id,
      nombre: u.nombre,
      apePaterno: u.apePaterno,
      apeMaterno: u.apeMaterno,
      user: u.user,
      password: "", // 🔥 NUNCA mostrar password
      estado: u.estado,
    });
  };

  // =====================
  // DELETE
  // =====================
  const eliminar = async (id) => {
    await fetch(API_URL, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id }),
    });

    listarUsuarios();
  };

  // =====================
  // LIMPIAR FORM
  // =====================
  const limpiarForm = () => {
    setForm({
      id: null,
      nombre: "",
      apePaterno: "",
      apeMaterno: "",
      user: "",
      password: "",
      estado: 1,
    });
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center text-primary mb-4">
        CRUD USUARIOS
      </h2>

      {/* FORMULARIO */}
      <div className="card shadow p-3 mb-4">
        <div className="row g-2">

          <div className="col-md-3">
            <input
              className="form-control"
              name="nombre"
              placeholder="Nombre"
              value={form.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="apePaterno"
              placeholder="Ape Paterno"
              value={form.apePaterno}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="apeMaterno"
              placeholder="Ape Materno"
              value={form.apeMaterno}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-3">
            <input
              className="form-control"
              name="user"
              placeholder="Usuario"
              value={form.user}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-2">
            <input
              type="password"
              className="form-control"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-12 mt-3">
            <button
              className={`btn ${form.id ? "btn-warning" : "btn-success"} w-100`}
              onClick={guardarUsuario}
            >
              {form.id ? "Actualizar Usuario" : "Guardar Usuario"}
            </button>
          </div>

        </div>
      </div>

      {/* TABLA */}
      <div className="card shadow p-3">

        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Ape Paterno</th>
              <th>Ape Materno</th>
              <th>Usuario</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.nombre}</td>
                <td>{u.apePaterno}</td>
                <td>{u.apeMaterno}</td>
                <td>{u.user}</td>

                <td>
                  {u.estado === 1 ? (
                    <span className="badge bg-success">Activo</span>
                  ) : (
                    <span className="badge bg-danger">Inactivo</span>
                  )}
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => editar(u)}
                  >
                    Editar
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => eliminar(u.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
}

export default App;