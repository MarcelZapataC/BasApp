const express = require('express');
const app = express();

// Puerto donde correrá el servidor backend
const PORT = 3000;

// Endpoint principal
app.get('/', (req, res) => {
    res.send('BasApp API está funcionando correctamente 🏀🔥');
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
