const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

const loggerAcessos = (req, tipoEvento, detalhes) => {
    const agora = new Date();
    const horaFormatada = agora.toLocaleString('pt-BR', {timeZone: 'America/Sao_Paulo' });

    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    const dispositivoHeader = req.headers['user-agent'] || 'Desconhecido';

    const dispositivoId = req.headers['x-device-id'] || 'Não informado';

    console.log(`\n=============================================================`);
    console.log(`[${horaFormatada}] | EVENTO: ${tipoEvento}`);
    console.log(`-------------------------------------------------------------`);
    console.log(`• IP de Origem  : ${ip}`);
    console.log(`• Dispositivo ID: ${dispositivoId}`);
    console.log(`• Plataforma/UA : ${dispositivoHeader}`);
    console.log(`• Detalhes      : ${detalhes}`);
    console.log(`=============================================================`);
};

app.post('/login', (req, res) => {
    const { cpf, dataNasc, tel } = req.body;
    const bancoDeDados = require('./notificapag-db-mock/banco.json');

    const clienteEncontrado = bancoDeDados.clientes.find(c => c.cpf === cpf);

    if (clienteEncontrado &&
        clienteEncontrado.dataNasc === dataNasc &&
        clienteEncontrado.tel === tel) {

        loggerAcessos(req, 'LOGIN_SUCESSO', `Cliente [${clienteEncontrado.nome}] autenticado com sucesso.`);
        
        return res.status(200).json({
            autenticado: true,
            mensagem: `Acesso liberado! Bem-vindo, ${clienteEncontrado.nome}!`
        });
    } else {
        
        loggerAcessos(req, 'LOGIN_FALHA', `Tentativa frustrada para o CPF: ${cpf}`);

        return res.status(401).json({
            autenticado: false,
            mensagem: "Dados não conferem. Verifique as informações."
        });
    }
});

app.get('/parcelas/:cpf', (req, res) => {
    const cpfRequisitado = req.params.cpf;
    const bancoDeDados = require('./notificapag-db-mock/banco.json');

    const cliente = bancoDeDados.clientes.find(c => c.cpf === cpfRequisitado);

    if (cliente) {
        loggerAcessos(req, 'CONSULTA_FATURAS', `Faturas do cliente [${cliente.nome}] enviadas.`);
        return res.status(200).json({
            nome: cliente.nome,
            parcelas: cliente.parcelas
        });
    } else {
        loggerAcessos(req, 'CONSULTA_ERRO', `Tentativa de buscar CPF inexistente: ${cpfRequisitado}`);
        return res.status(404).json({
            erro: "Cliente não encontrado no sistema da empresa."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando liso na porta ${PORT}!`);
});