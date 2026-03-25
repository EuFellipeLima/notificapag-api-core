const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/login', (req, res) => {
    const { cpf, dataNasc, tel } = req.body;
    const bancoDeDados = require('../notificapag-db-mock/banco.json');

    console.log(`Tentativa de login recebida para o CPF: ${cpf}`);

    const clienteEncontrado = bancoDeDados.clientes.find(c => c.cpf === cpf);

    if (clienteEncontrado &&
        clienteEncontrado.dataNasc === dataNasc &&
        clienteEncontrado.tel === tel) {
        
        return res.status(200).json({
            autenticado: true,
            mensagem: `Acesso liberado! Bem-vindo, ${clienteEncontrado.nome}!`
        });
    } else {
        return res.status(401).json({
            autenticado: false,
            mensagem: "Dados não conferem. Verifique as informações."
        });
    }
});

app.get('/parcelas/:cpf', (req, res) => {
    const cpfRequisitado = req.params.cpf;
    const bancoDeDados = require('../notificapag-db-mock/banco.json');

    const cliente = bancoDeDados.clientes.find(c => c.cpf === cpfRequisitado);

    if (cliente) {
        return res.status(200).json({
            nome: cliente.nome,
            parcelas: cliente.parcelas
        });
    } else {
        return res.status(404).json({
            erro: "Cliente não encontrado no sistema da empresa."
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000!");
});