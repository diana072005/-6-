const UserModel = require('../models/UserModel');
const { StoreEventManager } = require('../patterns/behavioral/Observer');

class UserController {
    constructor() {
        this.eventManager = new StoreEventManager();
    }

    // Страница списка пользователей
    async index(req, res) {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const filters = {
                role: req.query.role,
                search: req.query.search
            };

            const result = await UserModel.findAll(page, limit, filters);
            
            res.render('users/index', {
                title: 'Управление пользователями',
                users: result.users,
                pagination: result.pagination,
                filters: filters,
                currentPage: page
            });
        } catch (error) {
            console.error('Ошибка при получении пользователей:', error);
            res.status(500).render('error', {
                title: 'Ошибка',
                message: 'Не удалось загрузить список пользователей'
            });
        }
    }

    // Форма создания пользователя
    create(req, res) {
        res.render('users/create', {
            title: 'Создание пользователя',
            user: null,
            errors: []
        });
    }

    // Создание пользователя
    async store(req, res) {
        try {
            const userData = {
                name: req.body.name,
                email: req.body.email,
                password: req.body.password,
                role: req.body.role || 'customer'
            };

            const user = await UserModel.create(userData);
            
            // Отправка события о регистрации пользователя
            this.eventManager.userRegistered(user);
            
            req.session.success = 'Пользователь успешно создан';
            res.redirect('/users');
        } catch (error) {
            res.status(400).render('users/create', {
                title: 'Создание пользователя',
                user: req.body,
                errors: [error.message]
            });
        }
    }

    // Форма редактирования пользователя
    async edit(req, res) {
        try {
            const user = await UserModel.findById(req.params.id);
            if (!user) {
                throw new Error('Пользователь не найден');
            }

            res.render('users/edit', {
                title: 'Редактирование пользователя',
                user: user,
                errors: []
            });
        } catch (error) {
            req.session.error = error.message;
            res.redirect('/users');
        }
    }

    // Обновление пользователя
    async update(req, res) {
        try {
            const updates = {
                name: req.body.name,
                email: req.body.email,
                role: req.body.role
            };

            if (req.body.password) {
                updates.password = req.body.password;
            }

            await UserModel.update(req.params.id, updates);
            
            req.session.success = 'Пользователь успешно обновлен';
            res.redirect('/users');
        } catch (error) {
            res.status(400).render('users/edit', {
                title: 'Редактирование пользователя',
                user: { id: req.params.id, ...req.body },
                errors: [error.message]
            });
        }
    }

    // Удаление пользователя
    async destroy(req, res) {
        try {
            await UserModel.delete(req.params.id);
            req.session.success = 'Пользователь успешно удален';
            res.json({ success: true });
        } catch (error) {
            res.status(400).json({ 
                success: false, 
                error: error.message 
            });
        }
    }

    // Страница профиля пользователя
    async profile(req, res) {
        try {
            const user = await UserModel.findById(req.params.id);
            if (!user) {
                throw new Error('Пользователь не найден');
            }

            res.render('users/profile', {
                title: `Профиль: ${user.name}`,
                user: user
            });
        } catch (error) {
            req.session.error = error.message;
            res.redirect('/users');
        }
    }

    // Аутентификация
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await UserModel.authenticate(email, password);
            
            if (!user) {
                throw new Error('Неверный email или пароль');
            }

            req.session.user = {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            };

            req.session.success = 'Вы успешно вошли в систему';
            res.redirect('/');
        } catch (error) {
            res.render('auth/login', {
                title: 'Вход в систему',
                error: error.message,
                email: req.body.email
            });
        }
    }

    logout(req, res) {
        req.session.destroy();
        res.redirect('/');
    }
}

module.exports = new UserController();