<p align="center">
  <img src="docs/assets/notificapag_logo.webp" width="96" alt="Logo do NotificaPag" />
</p>

<h1 align="center">NotificaPag — API Core</h1>

<p align="center">
  <a href="./README.md">English</a> · <strong>Português (BR)</strong>
</p>

> **Protótipo Acadêmico (MVP):** Desenvolvido em 2026 como trabalho de faculdade. Mantido no ar no plano gratuito do Render como demonstração interativa.

API REST desenvolvida em **Node.js** e **Express 5** para intermediar a comunicação entre o aplicativo móvel NotificaPag e uma base JSON desacoplada via Git submodule.

## Demonstração Online

- **URL Base:** `https://notificapag-api-core.onrender.com`
- *Nota: Hospedada no plano gratuito do Render; a primeira requisição após inatividade pode levar ~50 segundos por conta do cold start.*

## Endpoints

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `POST` | `/login` | Valida credenciais cadastrais (`cpf`, `dataNasc`, `tel`) na base mockada. |
| `GET` | `/parcelas/:cpf` | Retorna o nome do cliente e a lista de parcelas (`valor`, `vencimento`, `status`). |

Ambas as rotas registram logs estruturados de acesso (horário em `America/Sao_Paulo`, IP, `User-Agent` e cabeçalho opcional `x-device-id`).

### Teste Rápido

```bash
curl -X POST https://notificapag-api-core.onrender.com/login \
  -H "Content-Type: application/json" \
  -d '{"cpf":"12345678900","dataNasc":"10-05-1999","tel":"22999998888"}'

curl https://notificapag-api-core.onrender.com/parcelas/12345678900

```

## Stack Tecnológica

* **Runtime e Framework:** Node.js, Express 5, CORS
* **Fonte de Dados:** Repositório JSON desacoplado via Git submodule (`notificapag-db-mock`)
* **Hospedagem:** Render (auto-deploy a partir da `main`)

## Escopo e Notas de Segurança

A autenticação baseada em dados cadastrais (KBA) e a rota `GET /parcelas/:cpf` sem validação de sessão foram simplificações intencionais para demonstração acadêmica com dados fictícios. Em ambiente de produção, a API exigiria autenticação por token (ex: JWT), validação de entrada, rate limiting e banco de dados relacional.

## Executando Localmente

```bash
git clone --recurse-submodules https://github.com/EuFellipeLima/notificapag-api-core.git
cd notificapag-api-core
npm install
npm start

```

## Repositórios Relacionados

| Repositório | Papel |
| --- | --- |
| [`notificapag-app-mobile`](https://github.com/EuFellipeLima/notificapag-app-mobile) | Aplicativo móvel em React Native (Expo) |
| **`notificapag-api-core`** | API REST em Node.js / Express (este repositório) |
| [`notificapag-db-mock`](https://github.com/EuFellipeLima/notificapag-db-mock) | Base de dados sintética em JSON |

## Licença

Todos os direitos reservados — © 2026 Fellipe Lima. Disponibilizado exclusivamente para avaliação acadêmica e demonstração de portfólio. Veja [`LICENSE`](LICENSE) para mais detalhes.
