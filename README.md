# API Connect

## Sobre o projeto
A **API Connect** é uma API REST desenvolvida para o gerenciamento de usuários. O projeto permite realizar operações de cadastro, consulta, atualização e exclusão de usuários por meio de requisições HTTP padronizadas. A API pode ser consumida e testada por clientes HTTP como Postman, Insomnia ou Thunder Client.

## Objetivo
Disponibilizar uma estrutura de back-end robusta e padronizada para o gerenciamento de usuários, garantindo:
* Cadastrar novos usuários com validação de entrada;
* Listar todos os usuários cadastrados;
* Buscar um usuário específico pelo seu ID;
* Atualizar completamente os dados de um usuário (PUT);
* Atualizar parcialmente os dados de um usuário (PATCH);
* Remover um usuário do sistema (DELETE);
* Validar requisições e retornar respostas padronizadas em formato JSON (`data` e `error`) com códigos de status HTTP adequados.

## Tecnologias utilizadas
* **Node.js** — Ambiente de execução JavaScript no servidor;
* **Express.js** — Framework web utilizado para criação da API e gerenciamento das rotas;
* **Nodemon** — Ferramenta utilizada durante o desenvolvimento para reinicialização automática do servidor;
* **JavaScript (ES6+)** — Linguagem de programação utilizada;
* **Postman** — Plataforma utilizada para testes das requisições e validação dos endpoints.

## Estrutura do projeto
```text
API-Connect/
├── postman/
├── src/
│   ├── controllers/
│   │   └── userController.js
│   ├── models/
│   │   └── userModel.js
│   ├── routes/
│   │   └── userRoutes.js
│   ├── services/
│   └── app.js
├── .gitignore
├── package-lock.json
├── package.json
└── README.md