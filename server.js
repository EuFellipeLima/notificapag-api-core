const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/teste', (req, res) => {
    res.send("API viva e respirando!")
});

app.post('/login', (req, res) => {
    const { cpf, dataNasc, tel } = req.body;

    console.log(`Tentativa de login recebida para o CPF: ${cpf}`);

    if (cpf === "12345678900" && dataNasc === "10-05-1999" && tel === "99") {
        return res.status(200).json({
            autenticado: true,
            mensagem: "Acesso liberado! Bem-vindo ao NotificaPag."
        });
    } else {
        return res.status(401).json({
            autenticado: false,
            mensagem: "Dados não conferem. Verifique as informações."
        })
    }

});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!");
});