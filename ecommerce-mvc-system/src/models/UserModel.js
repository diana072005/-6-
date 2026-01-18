const DataStore = require('../patterns/creational/Singleton');

class UserModel {
    constructor() {
        this.dataStore = DataStore;
    }

    // CRUD операции
    async findAll(page = 1, limit = 10, filters = {}) {
        let users = this.dataStore.getAllUsers();
        
        // Фильтрация
        if (filters.role) {
            users = users.filter(user => user.role === filters.role);
        }
        
        if (filters.search) {
            const search = filters.search.toLowerCase();
            users = users.filter(user => 
                user.name.toLowerCase().includes(search) ||
                user.email.toLowerCase().includes(search)
            );
        }
        
        // Сортировка
        users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        // Пагинация
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedUsers = users.slice(startIndex, endIndex);
        
        return {
            users: paginatedUsers,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(users.length / limit),
                totalItems: users.length,
                hasNext: endIndex < users.length,
                hasPrev: page > 1
            }
        };
    }

    async findById(id) {
        return this.dataStore.getUserById(id);
    }

    async findByEmail(email) {
        return this.dataStore.getUserByEmail(email);
    }

    async create(userData) {
        // Валидация
        if (!userData.name || !userData.email || !userData.password) {
            throw new Error('Имя, email и пароль обязательны');
        }

        // Проверка уникальности email
        const existingUser = await this.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('Пользователь с таким email уже существует');
        }

        // Хэширование пароля
        const hashedPassword = this.dataStore.hashPassword(userData.password);
        
        return this.dataStore.createUser({
            name: userData.name,
            email: userData.email,
            password: hashedPassword,
            role: userData.role || 'customer'
        });
    }

    async update(id, updates) {
        const user = await this.findById(id);
        if (!user) {
            throw new Error('Пользователь не найден');
        }

        // Если обновляется email, проверяем уникальность
        if (updates.email && updates.email !== user.email) {
            const existingUser = await this.findByEmail(updates.email);
            if (existingUser) {
                throw new Error('Email уже используется другим пользователем');
            }
        }

        // Если обновляется пароль, хэшируем его
        if (updates.password) {
            updates.password = this.dataStore.hashPassword(updates.password);
        }

        return this.dataStore.updateUser(id, updates);
    }

    async delete(id) {
        const user = await this.findById(id);
        if (!user) {
            throw new Error('Пользователь не найден');
        }
        return this.dataStore.deleteUser(id);
    }

    async authenticate(email, password) {
        const user = await this.findByEmail(email);
        if (!user) {
            return null;
        }

        const isValid = this.dataStore.verifyPassword(password, user.password);
        return isValid ? user : null;
    }

    async getStatistics() {
        const users = this.dataStore.getAllUsers();
        const stats = {
            total: users.length,
            byRole: {
                admin: users.filter(u => u.role === 'admin').length,
                customer: users.filter(u => u.role === 'customer').length
            },
            byDate: this.groupByDate(users),
            recent: users.slice(0, 5)
        };
        return stats;
    }

    groupByDate(users) {
        const groups = {};
        users.forEach(user => {
            const date = new Date(user.createdAt).toLocaleDateString('ru-RU');
            groups[date] = (groups[date] || 0) + 1;
        });
        return groups;
    }
}

module.exports = new UserModel();