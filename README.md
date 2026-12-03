# ⛪ Calebe Church — Plataforma Institucional

Aplicação web Full Stack desenvolvida para a **Calebe Church**, apresentando a identidade da igreja, ministérios, localização, redes sociais e programação dinâmica de cultos.

🌐 **Acesse em produção:** [https://www.calebechurch.com.br](https://www.calebechurch.com.br)

---

## 🚀 Tecnologias Utilizadas

**Frontend**
- React + TypeScript + Vite
- CSS3 modular com identidade visual personalizada (azul marinho e dourado metálico)
- Deploy contínuo na **Vercel** com domínio próprio e certificado SSL

**Backend**
- Python + FastAPI
- Pydantic para validação e serialização de dados
- SQLite com queries parametrizadas
- Hospedagem na **Render** com monitoramento 24/7 via **UptimeRobot**

---

## 🔒 Práticas de Segurança Aplicadas em Produção

- **API Read-Only:** Rotas públicas restritas exclusivamente aos métodos `GET` e `OPTIONS`.
- **Ocultação de Metadados:** Documentação interativa (`/docs`, `/redoc` e `/openapi.json`) desativada no ambiente de produção.
- **CORS Restrito:** Origens autorizadas limitadas estritamente aos domínios oficiais da aplicação.
- **Security Headers (`vercel.json`):** Proteção contra *Clickjacking* (`X-Frame-Options: DENY`), *MIME Sniffing* (`X-Content-Type-Options: nosniff`), vazamento de origem (`Referrer-Policy`) e acesso indevido a recursos do navegador (`Permissions-Policy`).
- **Build Otimizado:** *Source maps* desativados no build de produção do Vite.

---

## 📂 Estrutura do Projeto

```text
calebe-church/
├── backend/          # API FastAPI, schemas, serviços e banco SQLite
└── frontend/         # Aplicação React + TypeScript + Vite e configuração Vercel
cat << 'EOF' > ~/calebe-church/README.md
# ⛪ Calebe Church — Plataforma Institucional

Aplicação web Full Stack desenvolvida para a **Calebe Church**, apresentando a identidade da igreja, ministérios, localização, redes sociais e programação dinâmica de cultos.

🌐 **Acesse em produção:** [https://www.calebechurch.com.br](https://www.calebechurch.com.br)

---

## 🚀 Tecnologias Utilizadas

**Frontend**
- React + TypeScript + Vite
- CSS3 modular com identidade visual personalizada (azul marinho e dourado metálico)
- Deploy contínuo na **Vercel** com domínio próprio e certificado SSL

**Backend**
- Python + FastAPI
- Pydantic para validação e serialização de dados
- SQLite com queries parametrizadas
- Hospedagem na **Render** com monitoramento 24/7 via **UptimeRobot**

---

## 🔒 Práticas de Segurança Aplicadas em Produção

- **API Read-Only:** Rotas públicas restritas exclusivamente aos métodos `GET` e `OPTIONS`.
- **Ocultação de Metadados:** Documentação interativa (`/docs`, `/redoc` e `/openapi.json`) desativada no ambiente de produção.
- **CORS Restrito:** Origens autorizadas limitadas estritamente aos domínios oficiais da aplicação.
- **Security Headers (`vercel.json`):** Proteção contra *Clickjacking* (`X-Frame-Options: DENY`), *MIME Sniffing* (`X-Content-Type-Options: nosniff`), vazamento de origem (`Referrer-Policy`) e acesso indevido a recursos do navegador (`Permissions-Policy`).
- **Build Otimizado:** *Source maps* desativados no build de produção do Vite.

---

## 📂 Estrutura do Projeto

```text
calebe-church/
├── backend/          # API FastAPI, schemas, serviços e banco SQLite
└── frontend/         # Aplicação React + TypeScript + Vite e configuração Vercel
👨‍💻 Autor
Desenvolvido por Felipe Moreira Delfino

GitHub: @Feedelfino

LinkedIn: linkedin.com/in/feedelfino-dev
