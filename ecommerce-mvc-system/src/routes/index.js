const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/UsersController');

// Главная страница
router.get('/', (req, res) => {
    res.render('index', { 
        title: 'Главная страница',
        message: 'Добро пожаловать в систему управления онлайн-магазином!'
    });
});

// Маршруты для пользователей
router.get('/users', UsersController.index);
router.get('/users/create', UsersController.create);
router.post('/users', UsersController.store);
router.get('/users/:id/edit', UsersController.edit);
router.put('/users/:id', UsersController.update);
router.delete('/users/:id', UsersController.destroy);

module.exports = router;