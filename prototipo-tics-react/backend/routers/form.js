const express = require('express');
const router = express.Router();
const { sql, connectDB } = require('../db');

connectDB();

// Guardar CursosInscritos
router.post('/curso', async (req, res) => {
    const { curso, estudiante, fechaInicio, duracion, comentarios, confirmo } = req.body;
    try {
        await sql.query`
            INSERT INTO CursosInscritos (Curso, Estudiante, FechaInicio, Duracion, Comentarios, Confirmo)
            VALUES (${curso}, ${estudiante}, ${fechaInicio}, ${duracion}, ${comentarios}, ${confirmo})
        `;
        res.status(200).send({ mensaje: "Curso inscrito correctamente" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

// Guardar FormRegistros
router.post('/formulario', async (req, res) => {
    const { nombre, email, telefono, password, pais, categoria, notas, fechaNacimiento, genero, acepto } = req.body;
    try {
        await sql.query`
            INSERT INTO FormRegistros (Nombre, Email, Telefono, Password, Pais, Categoria, Notas, FechaNacimiento, Genero, Acepto)
            VALUES (${nombre}, ${email}, ${telefono}, ${password}, ${pais}, ${categoria}, ${notas}, ${fechaNacimiento}, ${genero}, ${acepto})
        `;
        res.status(200).send({ mensaje: "Registro guardado correctamente" });
    } catch (err) {
        res.status(500).send({ error: err.message });
    }
});

module.exports = router;
