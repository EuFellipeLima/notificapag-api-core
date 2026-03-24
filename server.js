const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/teste', (req, res) => {
    res.send("API viva e respirando!")
});

app.post('/login', (req, res) => {
    const pacoteQueChegou = req.body;
    console.log(pacoteQueChegou);

    res.status(200).json({
        mensagem: "A rota de login tá viva!",
        dadosRecebidos: pacoteQueChegou
    })
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!");
});