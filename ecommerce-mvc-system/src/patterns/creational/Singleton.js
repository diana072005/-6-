class DataStore {
    constructor() {
        if (!DataStore.instance) {
            this.users = new Map();
            this.products = new Map();
            this.orders = new Map();
            this.categories = new Map();
            this.counter = {
                users: 1,
                products: 1,
                orders: 1,
                categories: 1
            };
            
            // Инициализация тестовыми данными
            this.initializeTestData();
            DataStore.instance = this;
        }
        return DataStore.instance;
    }

    initializeTestData() {
        // Тестовые пользователи
        this.users.set(1, {
            id: 1,
            name: 'Администратор',
            email: 'admin@store.com',
            password: this.hashPassword('admin123'),
            role: 'admin',
            createdAt: new Date(),
            updatedAt: new Date()
        });

        // Тестовые товары
        this.products.set(1, {
            id: 1,
            name: 'Ноутбук HP Pavilion',
            description: '15.6" Full HD, Intel Core i5, 8GB RAM, 512GB SSD',
            price: 54999,
            category: 'Электроника',
            stock: 10,
            rating: 4.5,
            createdAt: new Date()
        });

        this.products.set(2, {
            id: 2,
            name: 'Смартфон Samsung Galaxy S23',
            description: '6.1" Dynamic AMOLED, 128GB, черный',
            price: 79999,
            category: 'Электроника',
            stock: 25,
            rating: 4.8,
            createdAt: new Date()
        });

        this.products.set(3, {
            id: 3,
            name: 'Кроссовки Nike Air Max',
            description: 'Беговые кроссовки, размер 42',
            price: 8999,
            category: 'Одежда и обувь',
            stock: 50,
            rating: 4.3,
            createdAt: new Date()
        });

        // Тестовые категории
        this.categories.set(1, { id: 1, name: 'Электроника', productCount: 2 });
        this.categories.set(2, { id: 2, name: 'Одежда и обувь', productCount: 1 });
        this.categories.set(3, { id: 3, name: 'Книги', productCount: 0 });
        this.categories.set(4, { id: 4, name: 'Дом и сад', productCount: 0 });
    }

    hashPassword(password) {
        // В реальном проекте используйте bcrypt
        return Buffer.from(password).toString('base64');
    }

    verifyPassword(password, hashedPassword) {
        return this.hashPassword(password) === hashedPassword;
    }

    // Методы для работы с пользователями
    getAllUsers() {
        return Array.from(this.users.values());
    }

    getUserById(id) {
        return this.users.get(parseInt(id));
    }

    getUserByEmail(email) {
        return Array.from(this.users.values()).find(user => user.email === email);
    }

    createUser(userData) {
        const id = this.counter.users++;
        const user = {
            id,
            ...userData,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.users.set(id, user);
        return user;
    }

    updateUser(id, updates) {
        const user = this.users.get(parseInt(id));
        if (user) {
            Object.assign(user, updates, { updatedAt: new Date() });
            this.users.set(parseInt(id), user);
            return user;
        }
        return null;
    }

    deleteUser(id) {
        return this.users.delete(parseInt(id));
    }

    // Методы для работы с товарами
    getAllProducts() {
        return Array.from(this.products.values());
    }

    getProductById(id) {
        return this.products.get(parseInt(id));
    }

    getProductsByCategory(category) {
        return Array.from(this.products.values())
            .filter(product => product.category === category);
    }

    createProduct(productData) {
        const id = this.counter.products++;
        const product = {
            id,
            ...productData,
            createdAt: new Date()
        };
        this.products.set(id, product);
        return product;
    }

    updateProduct(id, updates) {
        const product = this.products.get(parseInt(id));
        if (product) {
            Object.assign(product, updates);
            this.products.set(parseInt(id), product);
            return product;
        }
        return null;
    }

    deleteProduct(id) {
        return this.products.delete(parseInt(id));
    }

    // Методы для работы с заказами
    createOrder(orderData) {
        const id = this.counter.orders++;
        const order = {
            id,
            ...orderData,
            status: 'pending',
            createdAt: new Date(),
            updatedAt: new Date()
        };
        this.orders.set(id, order);
        return order;
    }

    // Получение статистики
    getStatistics() {
        return {
            totalUsers: this.users.size,
            totalProducts: this.products.size,
            totalOrders: this.orders.size,
            totalCategories: this.categories.size,
            inventoryValue: Array.from(this.products.values())
                .reduce((sum, product) => sum + (product.price * product.stock), 0)
        };
    }
}

// Экспортируем единственный экземпляр
const instance = new DataStore();
Object.freeze(instance);

module.exports = instance;