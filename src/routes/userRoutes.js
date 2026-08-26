const express = require('express');

const {
    createUser,
    getUsers,
    getUserById,
    updateUserPUT,
    updateUserPATCH
} = require('../controllers/userController');

const router = express.Router();

// POST - cadastrar usuário
router.post('/users', createUser);

// GET - listar usuários
router.get('/users', getUsers);

// GET - buscar usuário por ID
router.get('/users/:id', getUserById);

// PUT - atualizar usuário
router.put('/users/:id', updateUserPUT);

// PATCH - atualizar parcialmente
router.patch('/users/:id', updateUserPATCH);

module.exports = router;
