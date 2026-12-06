<p align="center">
  <img src="docs/assets/notificapag_logo.webp" width="96" alt="NotificaPag logo" />
</p>

<h1 align="center">NotificaPag — API Core</h1>

<p align="center">
  <strong>English</strong> · <a href="./README.pt-BR.md">Português (BR)</a>
</p>

> **Academic Prototype (MVP):** Developed in 2026 as a university coursework project. Kept live on Render's free tier as a lightweight demonstration endpoint.

REST API built with **Node.js** and **Express 5** that bridges the NotificaPag mobile app and a decoupled JSON dataset linked via Git submodule.

## Live Demo

- **Base URL:** `https://notificapag-api-core.onrender.com`
- *Note: Hosted on Render's free tier; the first request after inactivity may take ~50 seconds due to cold start.*

## Endpoints

| Method | Route | Description |
| :--- | :--- | :--- |
| `POST` | `/login` | Validates KBA credentials (`cpf`, `dataNasc`, `tel`) against the mock dataset. |
| `GET` | `/parcelas/:cpf` | Returns the client's display name and list of installments (`valor`, `vencimento`, `status`). |

Both routes log structured access metadata (`America/Sao_Paulo` timestamp, IP, `User-Agent`, and optional `x-device-id` header).

### Quick Test

```bash
curl -X POST https://notificapag-api-core.onrender.com/login \
  -H "Content-Type: application/json" \
  -d '{"cpf":"12345678900","dataNasc":"10-05-1999","tel":"22999998888"}'

curl https://notificapag-api-core.onrender.com/parcelas/12345678900

```

## Tech Stack

* **Runtime & Framework:** Node.js, Express 5, CORS
* **Data Source:** Decoupled JSON repository via Git submodule (`notificapag-db-mock`)
* **Hosting:** Render (auto-deploy from `main`)

## Scope & Security Notes

Knowledge-based authentication (KBA) and the unauthenticated `GET /parcelas/:cpf` route were intentional simplifications for an academic demonstration using synthetic data. In a production environment, this API would require token-based authentication (e.g., JWT), input sanitization, rate limiting, and a relational database.

## Running Locally

```bash
git clone --recurse-submodules https://github.com/EuFellipeLima/notificapag-api-core.git
cd notificapag-api-core
npm install
npm start

```

## Related Repositories

| Repository | Role |
| --- | --- |
| [`notificapag-app-mobile`](https://github.com/EuFellipeLima/notificapag-app-mobile) | React Native (Expo) client application |
| **`notificapag-api-core`** | Node.js / Express REST API (this repository) |
| [`notificapag-db-mock`](https://github.com/EuFellipeLima/notificapag-db-mock) | Synthetic JSON dataset |

## License

All rights reserved — © 2026 Fellipe Lima. Provided solely for academic evaluation and portfolio demonstration. See [`LICENSE`](LICENSE) for details.
