const express = require("express");
const path = require("path");

const app = express();

// Compartir todos los archivos del proyecto
app.use(express.static(__dirname));

// Mostrar index.html al ingresar a localhost
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});