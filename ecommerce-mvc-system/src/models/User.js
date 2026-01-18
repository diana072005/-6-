// Модель User с хранением данных в памяти
class UserModel {
    constructor() {
        this.users = [
            { id: 1, name: 'Администратор', email: 'admin@example.com', role: 'admin', createdAt: new Date() },
            { id: 2, name: 'Иван Иванов', email: 'ivan@example.com', role: 'customer', createdAt: new Date() },
            { id: 3, name: 'Мария Петрова', email: 'maria@example.com', role: 'customer', createdAt: new Date() }
        ];
        this.nextId = 4;
    }

    // Получить всех пользователей
    async findAll() {
        return this.users;
    }

    // Найти пользователя по ID
    async findById(id) {
        return this.users.find(user => user.id === parseInt(id));
    }

    // Создать пользователя
    async createUser(userData) {
        const newUser = {
            id: this.nextId++,
            ...userData,
            createdAt: new Date()
        };
        this.users.push(newUser);
        return newUser;
    }

    // Обновить пользователя
    async updateUser(id, updateData) {
        const index = this.users.findIndex(user => user.id === parseInt(id));
        if (index !== -1) {
            this.users[index] = {
                ...this.users[index],
                ...updateData,
                id: parseInt(id) // Сохраняем оригинальный ID
            };
            return this.users[index];
        }
        return null;
    }

    // Удалить пользователя
    async deleteUser(id) {
        const index = this.users.findIndex(user => user.id === parseInt(id));
        if (index !== -1) {
            const deletedUser = this.users[index];
            this.users.splice(index, 1);
            return deletedUser;
        }
        return null;
    }
}

module.exports = new UserModel();