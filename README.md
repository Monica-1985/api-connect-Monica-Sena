<h1>API Connect</h1>

<h2>Sobre o projeto</h2>
<p>A <strong>API Connect</strong> é uma API REST desenvolvida para o gerenciamento de usuários. O projeto permite realizar operações de cadastro, consulta, atualização e exclusão de usuários por meio de requisições HTTP padronizadas. A API pode ser consumida e testada por clientes HTTP como Postman, Insomnia ou Thunder Client.</p>

<h2>Objetivo</h2>
<p>Disponibilizar uma estrutura de back-end para o gerenciamento de usuários, garantindo:</p>
<ul>
  <li>Cadastrar novos usuários com validação de entrada;</li>
  <li>Listar todos os usuários cadastrados;</li>
  <li>Buscar um usuário específico pelo seu ID;</li>
  <li>Atualizar completamente os dados de um usuário (PUT);</li>
  <li>Atualizar parcialmente os dados de um usuário (PATCH);</li>
  <li>Remover um usuário do sistema (DELETE);</li>
  <li>Validar requisições e retornar respostas em formato JSON (<code>data</code> para sucesso e <code>error</code> para falhas) com códigos de status HTTP adequados.</li>
</ul>

<h2>Tecnologias utilizadas</h2>
<ul>
  <li><strong>Node.js</strong> — Ambiente de execução JavaScript no servidor;</li>
  <li><strong>Express.js</strong> — Framework web utilizado para criação da API e gerenciamento das rotas;</li>
  <li><strong>Nodemon</strong> — Ferramenta utilizada durante o desenvolvimento para reinicialização automática do servidor;</li>
  <li><strong>JavaScript (ES6+)</strong> — Linguagem de programação utilizada;</li>
  <li><strong>Postman</strong> — Plataforma utilizada para testes das requisições e validação dos endpoints.</li>
</ul>

<h2>Estrutura do projeto</h2>
<pre><code>API-Connect/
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
└── README.md</code></pre>

<h2>Pré-requisitos</h2>
<p>Para executar o projeto localmente, é necessário ter instalado:</p>
<ul>
  <li><strong>Node.js</strong></li>
  <li><strong>npm</strong></li>
  <li><strong>Git</strong></li>
</ul>

<h2>Instalação</h2>
<ol>
  <li>Clone o repositório:</li>
  <pre><code>git clone https://github.com/Monica-1985/api-connect-Monica-Sena.git</code></pre>

  <li>Acesse a pasta do projeto:</li>
  <pre><code>cd api-connect-Monica-Sena</code></pre>

  <li>Instale as dependências:</li>
  <pre><code>npm install</code></pre>
</ol>

<h2>Execução da aplicação</h2>

<h3>Modo de desenvolvimento</h3>
<p>Para executar a aplicação utilizando o Nodemon:</p>
<pre><code>npm run dev</code></pre>

<h3>Modo normal</h3>
<p>Para executar a aplicação utilizando Node.js:</p>
<pre><code>npm start</code></pre>

<p>Após iniciar o servidor, a API estará disponível em: <code>http://localhost:3000</code></p>

<hr>

<h2>Endpoints</h2>

<table border="1">
  <thead>
    <tr>
      <th>Método</th>
      <th>Endpoint</th>
      <th>Descrição</th>
      <th>Status Sucesso</th>
      <th>Status Erro</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>POST</strong></td>
      <td><code>/users</code></td>
      <td>Cadastrar um novo usuário</td>
      <td><code>201 Created</code></td>
      <td><code>400 Bad Request</code></td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/users</code></td>
      <td>Listar todos os usuários</td>
      <td><code>200 OK</code></td>
      <td>—</td>
    </tr>
    <tr>
      <td><strong>GET</strong></td>
      <td><code>/users/:id</code></td>
      <td>Buscar usuário por ID</td>
      <td><code>200 OK</code></td>
      <td><code>400</code> / <code>404 Not Found</code></td>
    </tr>
    <tr>
      <td><strong>PUT</strong></td>
      <td><code>/users/:id</code></td>
      <td>Atualizar dados do usuário (total)</td>
      <td><code>200 OK</code></td>
      <td><code>400</code> / <code>404 Not Found</code></td>
    </tr>
    <tr>
      <td><strong>PATCH</strong></td>
      <td><code>/users/:id</code></td>
      <td>Atualizar dados do usuário (parcial)</td>
      <td><code>200 OK</code></td>
      <td><code>400</code> / <code>404 Not Found</code></td>
    </tr>
    <tr>
      <td><strong>DELETE</strong></td>
      <td><code>/users/:id</code></td>
      <td>Remover um usuário</td>
      <td><code>200 OK</code></td>
      <td><code>400</code> / <code>404 Not Found</code></td>
    </tr>
  </tbody>
</table>

<hr>

<h2>Exemplos de Requisições e Respostas</h2>

<h3>1. Cadastrar usuário (<code>POST /users</code>)</h3>
<p><strong>Corpo da requisição (JSON):</strong></p>
<pre><code>{
  "nome": "Ana",
  "email": "ana@email.com"
}</code></pre>

<p><strong>Resposta de sucesso (<code>201 Created</code>):</strong></p>
<pre><code>{
  "data": {
    "id": 1,
    "nome": "Ana",
    "email": "ana@email.com"
  }
}</code></pre>

<p><strong>Resposta de erro (<code>400 Bad Request</code>):</strong></p>
<pre><code>{
  "error": "Nome e e-mail são obrigatórios e devem ser válidos."
}</code></pre>

<hr>

<h3>2. Listar usuários (<code>GET /users</code>)</h3>
<p><strong>Resposta de sucesso (<code>200 OK</code>):</strong></p>
<pre><code>{
  "data": [
    {
      "id": 1,
      "nome": "Ana",
      "email": "ana@email.com"
    }
  ]
}</code></pre>

<hr>

<h3>3. Buscar usuário por ID (<code>GET /users/:id</code>)</h3>
<p><strong>Resposta de sucesso (<code>200 OK</code>):</strong></p>
<pre><code>{
  "data": {
    "id": 1,
    "nome": "Ana",
    "email": "ana@email.com"
  }
}</code></pre>

<p><strong>Resposta de erro (<code>404 Not Found</code>):</strong></p>
<pre><code>{
  "error": "Usuário não encontrado."
}</code></pre>

<hr>

<h3>4. Atualizar usuário (<code>PUT /users/:id</code>)</h3>
<p><strong>Corpo da requisição (JSON):</strong></p>
<pre><code>{
  "nome": "Ana Silva",
  "email": "anasilva@email.com"
}</code></pre>

<p><strong>Resposta de sucesso (<code>200 OK</code>):</strong></p>
<pre><code>{
  "data": {
    "id": 1,
    "nome": "Ana Silva",
    "email": "anasilva@email.com"
  }
}</code></pre>

<hr>

<h3>5. Atualização parcial de usuário (<code>PATCH /users/:id</code>)</h3>
<p><strong>Corpo da requisição (JSON):</strong></p>
<pre><code>{
  "nome": "Ana Souza"
}</code></pre>

<p><strong>Resposta de sucesso (<code>200 OK</code>):</strong></p>
<pre><code>{
  "data": {
    "id": 1,
    "nome": "Ana Souza",
    "email": "anasilva@email.com"
  }
}</code></pre>

<hr>

<h3>6. Excluir usuário (<code>DELETE /users/:id</code>)</h3>
<p><strong>Resposta de sucesso (<code>200 OK</code>):</strong></p>
<pre><code>{
  "data": {
    "mensagem": "Usuário excluído com sucesso.",
    "usuario": {
      "id": 1,
      "nome": "Ana Souza",
      "email": "anasilva@email.com"
    }
  }
}</code></pre>

<hr>

<h2>Licença</h2>
<p>Este projeto foi desenvolvido para fins acadêmicos.</p>
