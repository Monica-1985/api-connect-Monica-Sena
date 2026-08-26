Markdown# API Connect

## Sobre o projeto
A **API Connect** é uma API REST desenvolvida para o gerenciamento de usuários. O projeto permite realizar operações de cadastro, consulta, atualização e exclusão de usuários por meio de requisições HTTP padronizadas. A API pode ser consumida e testada por clientes HTTP como Postman, Insomnia ou Thunder Client.

## Objetivo
Disponibilizar uma estrutura de back-end para o gerenciamento de usuários, garantindo:
* Cadastrar novos usuários com validação de entrada;
* Listar todos os usuários cadastrados;
* Buscar um usuário específico pelo seu ID;
* Atualizar completamente os dados de um usuário (PUT);
* Atualizar parcialmente os dados de um usuário (PATCH);
* Remover um usuário do sistema (DELETE);
* Validar requisições e retornar respostas em formato JSON (`data` para sucesso e `error` para falhas) com códigos de status HTTP adequados.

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
Pré-requisitosPara executar o projeto localmente, é necessário ter instalado:Node.jsnpmGitInstalaçãoClone o repositório:Bashgit clone [https://github.com/Monica-1985/api-connect-Monica-Sena.git](https://github.com/Monica-1985/api-connect-Monica-Sena.git)
Acesse a pasta do projeto:Bashcd api-connect-Monica-Sena
Instale as dependências:Bashnpm install
Execução da aplicaçãoModo de desenvolvimentoPara executar a aplicação utilizando o Nodemon:Bashnpm run dev
Modo normalPara executar a aplicação utilizando Node.js:Bashnpm start
Após iniciar o servidor, a API estará disponível em: http://localhost:3000EndpointsMétodoEndpointDescriçãoStatus SucessoStatus ErroPOST/usersCadastrar um novo usuário201 Created400 Bad RequestGET/usersListar todos os usuários200 OK—GET/users/:idBuscar usuário por ID200 OK400 / 404 Not FoundPUT/users/:idAtualizar dados do usuário (total)200 OK400 / 404 Not FoundPATCH/users/:idAtualizar dados do usuário (parcial)200 OK400 / 404 Not FoundDELETE/users/:idRemover um usuário200 OK400 / 404 Not FoundExemplos de Requisições e Respostas1. Cadastrar usuário (POST /users)Corpo da requisição (JSON):JSON{
  "nome": "Ana",
  "email": "ana@email.com"
}
Resposta de sucesso (201 Created):JSON{
  "data": {
    "id": 1,
    "nome": "Ana",
    "email": "ana@email.com"
  }
}
Resposta de erro (400 Bad Request):JSON{
  "error": "Nome e e-mail são obrigatórios e devem ser válidos."
}
2. Listar usuários (GET /users)Resposta de sucesso (200 OK):JSON{
  "data": [
    {
      "id": 1,
      "nome": "Ana",
      "email": "ana@email.com"
    }
  ]
}
3. Buscar usuário por ID (GET /users/:id)Resposta de sucesso (200 OK):JSON{
  "data": {
    "id": 1,
    "nome": "Ana",
    "email": "ana@email.com"
  }
}
Resposta de erro (404 Not Found):JSON{
  "error": "Usuário não encontrado."
}
4. Atualizar usuário (PUT /users/:id)Corpo da requisição (JSON):JSON{
  "nome": "Ana Silva",
  "email": "anasilva@email.com"
}
Resposta de sucesso (200 OK):JSON{
  "data": {
    "id": 1,
    "nome": "Ana Silva",
    "email": "anasilva@email.com"
  }
}
5. Atualização parcial de usuário (PATCH /users/:id)Corpo da requisição (JSON):JSON{
  "nome": "Ana Souza"
}
Resposta de sucesso (200 OK):JSON{
  "data": {
    "id": 1,
    "nome": "Ana Souza",
    "email": "anasilva@email.com"
  }
}
6. Excluir usuário (DELETE /users/:id)Resposta de sucesso (200 OK):JSON{
  "data": {
    "mensagem": "Usuário excluído com sucesso.",
    "usuario": {
      "id": 1,
      "nome": "Ana Souza",
      "email": "anasilva@email.com"
    }
  }
}
Licença
Este projeto foi desenvolvido para fins acadêmicos.