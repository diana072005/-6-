const User = require('../models/User');

class UsersController {
    // Получение всех пользователей (GET /users)
    async index(req, res) {
        try {
            const users = await User.findAll();
            res.render('users/index', { 
                users,
                title: 'Список пользователей'
            });
        } catch (error) {
            console.error('Ошибка при получении пользователей:', error);
            res.status(500).render('error', { 
                message: 'Ошибка при получении пользователей' 
            });
        }
    }

    // Отображение формы создания пользователя (GET /users/create)
    create(req, res) {
        res.render('users/form', { 
            user: null,
            title: 'Создание пользователя',
            action: '/users'
        });
    }

    // Создание нового пользователя (POST /users)
    async store(req, res) {
        try {
            const { name, email, role } = req.body;
            
            // Валидация
            if (!name || !email) {
                return res.status(400).render('users/form', {
                    user: req.body,
                    error: 'Имя и email обязательны для заполнения',
                    title: 'Создание пользователя'
                });
            }

            const user = await User.createUser({
                name,
                email,
                role: role || 'customer'
            });

            res.redirect('/users');
        } catch (error) {
            console.error('Ошибка при создании пользователя:', error);
            res.status(500).render('error', { 
                message: 'Ошибка при создании пользователя' 
            });
        }
    }

    // Отображение формы редактирования (GET /users/:id/edit)
    async edit(req, res) {
        try {
            const user = await User.findById(req.params.id);
            if (!user) {
                return res.status(404).render('error', { 
                    message: 'Пользователь не найден' 
                });
            }
            
            res.render('users/form', { 
                user,
                title: 'Редактирование пользователя',
                action: `/users/${user.id}?_method=PUT`
            });
        } catch (error) {
            console.error('Ошибка при получении пользователя:', error);
            res.status(500).render('error', { 
                message: 'Ошибка при получении пользователя' 
            });
        }
    }

    // Обновление пользователя (PUT /users/:id)
    async update(req, res) {
        try {
            const { name, email, role } = req.body;
            
            // Валидация
            if (!name || !email) {
                return res.status(400).render('users/form', {
                    user: req.body,
                    error: 'Имя и email обязательны',
                    title: 'Редактирование пользователя'
                });
            }

            const updatedUser = await User.updateUser(req.params.id, {
                name,
                email,
                role
            });

            if (!updatedUser) {
                return res.status(404).render('error', { 
                    message: 'Пользователь не найден' 
                });
            }

            res.redirect('/users');
        } catch (error) {
            console.error('Ошибка при обновлении пользователя:', error);
            res.status(500).render('error', { 
                message: 'Ошибка при обновлении пользователя' 
            });
        }
    }

    // Удаление пользователя (DELETE /users/:id)
    async destroy(req, res) {
        try {
            const deletedUser = await User.deleteUser(req.params.id);
            
            if (!deletedUser) {
                return res.status(404).json({ 
                    success: false, 
                    message: 'Пользователь не найден' 
                });
            }

            res.redirect('/users');
        } catch (error) {
            console.error('Ошибка при удалении пользователя:', error);
            res.status(500).render('error', { 
                message: 'Ошибка при удалении пользователя' 
            });
        }
    }
}

module.exports = new UsersController();