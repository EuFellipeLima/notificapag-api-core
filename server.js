const express = require('express');
const app = express();

app.get('/teste', (req, res) => {
    res.send("API viva e respirando!")
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!");
});