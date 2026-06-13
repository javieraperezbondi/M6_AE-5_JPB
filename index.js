const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());

const archivo = "./data.json";


// GET - Obtener todos los cursos

app.get("/cursos", (req, res) => {
  const datos = JSON.parse(fs.readFileSync(archivo));

  res.json(datos);
});


// GET por ID

app.get("/cursos/:id", (req, res) => {
  const datos = JSON.parse(fs.readFileSync(archivo));

  const curso = datos.find(
    c => c.id == req.params.id
  );

  if (!curso) {
    return res.status(404).json({
      mensaje: "Curso no encontrado"
    });
  }

  res.json(curso);
});


// POST - Agregar curso

app.post("/cursos", (req, res) => {

  const datos = JSON.parse(
    fs.readFileSync(archivo)
  );

  const nuevoCurso = {
    id: datos.length + 1,
    ...req.body
  };

  datos.push(nuevoCurso);

  fs.writeFileSync(
    archivo,
    JSON.stringify(datos, null, 2)
  );

  res.status(201).json(nuevoCurso);
});


// PUT - Editar curso

app.put("/cursos/:id", (req, res) => {

  let datos = JSON.parse(
    fs.readFileSync(archivo)
  );

  const indice = datos.findIndex(
    c => c.id == req.params.id
  );

  if (indice === -1) {
    return res.status(404).json({
      mensaje: "Curso no encontrado"
    });
  }

  datos[indice] = {
    ...datos[indice],
    ...req.body
  };

  fs.writeFileSync(
    archivo,
    JSON.stringify(datos, null, 2)
  );

  res.json(datos[indice]);
});


// DELETE - Eliminar curso

app.delete("/cursos/:id", (req, res) => {

  let datos = JSON.parse(
    fs.readFileSync(archivo)
  );

  const nuevosDatos = datos.filter(
    c => c.id != req.params.id
  );

  fs.writeFileSync(
    archivo,
    JSON.stringify(nuevosDatos, null, 2)
  );

  res.json({
    mensaje: "Curso eliminado"
  });
});


app.listen(PORT, () => {
  console.log(
    `Servidor ejecutándose en http://localhost:${PORT}`
  );
});