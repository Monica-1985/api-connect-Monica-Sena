// Simulação do banco de dados em memória
let users = [];
let nextId = 1;

function getNextId() {
    return nextId++;
}

// POST - Cadastro
function createUser(req, res) {
    const { nome, email } = req.body;

    if (
        !nome ||
        !email ||
        typeof nome !== 'string' ||
        typeof email !== 'string' ||
        !nome.trim() ||
        !email.trim()
    ) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios e devem ser válidos.'
        });
    }

    const novoUsuario = {
        id: getNextId(),
        nome: nome.trim(),
        email: email.trim().toLowerCase()
    };

    users.push(novoUsuario);

    return res.status(201).json({
        data: novoUsuario
    });
}

// GET - Listar todos
function getUsers(req, res) {
    return res.status(200).json({
        data: users
    });
}

// GET - Buscar por ID
function getUserById(req, res) {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    return res.status(200).json({
        data: user
    });
}

// PUT - Atualização
function updateUserPUT(req, res) {
    const { id } = req.params;
    const { nome, email } = req.body;

    const user = users.find(u => u.id === Number(id));

    if (!user) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    if (
        !nome ||
        !email ||
        typeof nome !== 'string' ||
        typeof email !== 'string' ||
        !nome.trim() ||
        !email.trim()
    ) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios para substituição total (PUT).'
        });
    }

    user.nome = nome.trim();
    user.email = email.trim().toLowerCase();

    return res.status(200).json({
        data: user
    });
}

// PATCH - Atualização parcial
function updateUserPATCH(req, res) {
    const { id } = req.params;
    const { nome, email } = req.body;

    const user = users.find(u => u.id === Number(id));

    if (!user) {
        return res.status(404).json({
            error: 'Usuário não encontrado.'
        });
    }

    if (nome === undefined && email === undefined) {
        return res.status(400).json({
            error: 'Forneça ao menos um campo (nome ou e-mail) para atualização.'
        });
    }

    if (nome !== undefined) {
        if (typeof nome !== 'string' || !nome.trim()) {
            return res.status(400).json({
                error: 'O campo nome não pode ser vazio.'
            });
        }

        user.nome = nome.trim();
    }

    if (email !== undefined) {
        if (typeof email !== 'string' || !email.trim()) {
            return res.status(400).json({
                error: 'O campo e-mail não pode ser vazio.'
            });
        }

        user.email = email.trim().toLowerCase();
    }

    return res.status(200).json({
        data: user
    });
}

module.exports = {
    createUser,
    getUsers,
    getUserById,
    updateUserPUT,
    updateUserPATCH
};
