# API Connect

## 📌 Sobre o projeto

A **API Connect** é uma API REST desenvolvida para gerenciamento de usuários. O projeto permite realizar operações de cadastro, consulta e atualização de usuários por meio de requisições HTTP.

A API pode ser utilizada por ferramentas como Postman, Insomnia ou Thunder Client para realizar testes e consumir seus endpoints.

## 🎯 Objetivo

O objetivo da API é disponibilizar uma estrutura de back-end para gerenciamento de usuários, permitindo:

* Cadastrar novos usuários;
* Listar todos os usuários cadastrados;
* Buscar um usuário pelo seu ID;
* Atualizar completamente os dados de um usuário;
* Atualizar parcialmente os dados de um usuário;
* Validar requisições e retornar códigos HTTP adequados.

## 🛠️ Tecnologias utilizadas

* **Node.js** — ambiente de execução JavaScript;
* **Express.js 5.2.1** — framework utilizado para criação da API e gerenciamento das rotas;
* **Nodemon 3.1.14** — utilizado durante o desenvolvimento para reiniciar automaticamente o servidor após alterações;
* **JavaScript** — linguagem utilizada no desenvolvimento;
* **Postman** — utilizado para testes das requisições HTTP.

## 📁 Estrutura do projeto

```text
API-Connect/
├── .postman/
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
```

## ⚙️ Pré-requisitos

Para executar o projeto localmente, é necessário ter instalado:

* Node.js;
* npm;
* Git.

## 🚀 Instalação

Clone o repositório:

```bash
git clone https://github.com/Monica-1985/api-connect-Monica-Sena.git
```

Acesse a pasta do projeto:

```bash
cd api-connect-Monica-Sena
```

Instale as dependências:

```bash
npm install
```

## ▶️ Execução da aplicação

### Modo de desenvolvimento

Para executar a aplicação utilizando o Nodemon:

```bash
npm run dev
```

### Modo normal

Para executar a aplicação com Node.js:

```bash
npm start
```

Após iniciar o servidor, a API estará disponível em:

```text
http://localhost:3000
```

## 🔗 Endpoints

A API possui os seguintes endpoints:

| Método | Endpoint     | Descrição                         |
| ------ | ------------ | --------------------------------- |
| POST   | `/users`     | Cadastrar um novo usuário         |
| GET    | `/users`     | Listar todos os usuários          |
| GET    | `/users/:id` | Buscar usuário por ID             |
| PUT    | `/users/:id` | Atualizar usuário                 |
| PATCH  | `/users/:id` | Atualizar parcialmente um usuário |

---

## 1. Cadastrar usuário

**POST** `/users`

Cria um novo usuário.

### Exemplo de requisição

```json
{
  "nome": "Ana",
  "email": "ana@email.com"
}
```

### Resposta esperada

```json
{
  "data": {
    "id": 1,
    "nome": "Ana",
    "email": "ana@email.com"
  }
}
```

**Código de sucesso:** `201 Created`

---

## 2. Listar usuários

**GET** `/users`

Retorna todos os usuários cadastrados.

### Exemplo

```text
GET http://localhost:3000/users
```

### Código de sucesso

`200 OK`

---

## 3. Buscar usuário por ID

**GET** `/users/:id`

Busca um usuário específico utilizando seu ID.

### Exemplo

```text
GET http://localhost:3000/users/1
```

### Código de sucesso

`200 OK`

Caso o ID informado não exista, a API retorna:

`404 Not Found`

---

## 4. Atualizar usuário

**PUT** `/users/:id`

Atualiza os dados de um usuário existente.

### Exemplo

```text
PUT http://localhost:3000/users/1
```

### Corpo da requisição

```json
{
  "nome": "Ana Silva",
  "email": "anasilva@email.com"
}
```

O método PUT é utilizado para atualizar os dados do usuário.

---

## 5. Atualização parcial de usuário

**PATCH** `/users/:id`

Permite atualizar parcialmente os dados de um usuário.

### Exemplo

```text
PATCH http://localhost:3000/users/1
```

### Corpo da requisição

```json
{
  "nome": "Ana Souza"
}
```

O método PATCH permite alterar apenas os campos necessários.

## 📊 Códigos HTTP

| Código | Significado | Situação                                 |
| ------ | ----------- | ---------------------------------------- |
| `200`  | OK          | Requisição realizada com sucesso         |
| `201`  | Created     | Usuário criado com sucesso               |
| `400`  | Bad Request | Dados inválidos ou obrigatórios ausentes |
| `404`  | Not Found   | Usuário não encontrado                   |

## 🧪 Testes da API

A API foi testada utilizando o Postman, contemplando cenários de sucesso e de falha.

Foram realizados os seguintes testes:

1. Cadastro de usuário com nome e e-mail — `201 Created`;
2. Tentativa de cadastro sem o campo de e-mail — `400 Bad Request`;
3. Listagem geral de usuários — `200 OK`;
4. Busca de usuário com ID inexistente — `404 Not Found`.

Os testes têm como objetivo verificar o funcionamento das rotas e o comportamento da API em situações de sucesso e erro.

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos.
