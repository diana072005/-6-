const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');

// Аутентификация
router.get('/login', (req, res) => {
    res.render('auth/login', { title: 'Вход в систему' });
});

router.post('/login', UserController.login);
router.get('/logout', UserController.logout);

// CRUD операции
router.get('/', UserController.index);
router.get('/create', UserController.create);
router.post('/', UserController.store);
router.get('/:id/edit', UserController.edit);
router.put('/:id', UserController.update);
router.delete('/:id', UserController.destroy);
router.get('/:id/profile', UserController.profile);

module.exports = router;