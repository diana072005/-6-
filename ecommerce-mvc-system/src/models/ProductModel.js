const DataStore = require('../patterns/creational/Singleton');

class ProductModel {
    constructor() {
        this.dataStore = DataStore;
    }

    async findAll(page = 1, limit = 12, filters = {}) {
        let products = this.dataStore.getAllProducts();
        
        // Фильтрация по категории
        if (filters.category) {
            products = products.filter(p => p.category === filters.category);
        }
        
        // Фильтрация по цене
        if (filters.minPrice) {
            products = products.filter(p => p.price >= filters.minPrice);
        }
        if (filters.maxPrice) {
            products = products.filter(p => p.price <= filters.maxPrice);
        }
        
        // Поиск
        if (filters.search) {
            const search = filters.search.toLowerCase();
            products = products.filter(p => 
                p.name.toLowerCase().includes(search) ||
                p.description.toLowerCase().includes(search)
            );
        }
        
        // Сортировка
        if (filters.sort) {
            switch(filters.sort) {
                case 'price_asc':
                    products.sort((a, b) => a.price - b.price);
                    break;
                case 'price_desc':
                    products.sort((a, b) => b.price - a.price);
                    break;
                case 'newest':
                    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                    break;
                case 'rating':
                    products.sort((a, b) => b.rating - a.rating);
                    break;
            }
        }
        
        // Пагинация
        const startIndex = (page - 1) * limit;
        const endIndex = page * limit;
        const paginatedProducts = products.slice(startIndex, endIndex);
        
        return {
            products: paginatedProducts,
            pagination: {
                currentPage: page,
                totalPages: Math.ceil(products.length / limit),
                totalItems: products.length,
                hasNext: endIndex < products.length,
                hasPrev: page > 1
            },
            filters: {
                categories: this.getCategories(),
                priceRange: this.getPriceRange(products)
            }
        };
    }

    async findById(id) {
        return this.dataStore.getProductById(id);
    }

    async create(productData) {
        // Валидация
        if (!productData.name || !productData.price) {
            throw new Error('Название и цена товара обязательны');
        }

        if (productData.price < 0) {
            throw new Error('Цена не может быть отрицательной');
        }

        if (productData.stock && productData.stock < 0) {
            throw new Error('Количество на складе не может быть отрицательным');
        }

        return this.dataStore.createProduct({
            name: productData.name,
            description: productData.description || '',
            price: parseFloat(productData.price),
            category: productData.category || 'Другое',
            stock: productData.stock || 0,
            rating: productData.rating || 0
        });
    }

    async update(id, updates) {
        const product = await this.findById(id);
        if (!product) {
            throw new Error('Товар не найден');
        }

        // Валидация обновлений
        if (updates.price !== undefined && updates.price < 0) {
            throw new Error('Цена не может быть отрицательной');
        }

        if (updates.stock !== undefined && updates.stock < 0) {
            throw new Error('Количество на складе не может быть отрицательным');
        }

        return this.dataStore.updateProduct(id, updates);
    }

    async delete(id) {
        const product = await this.findById(id);
        if (!product) {
            throw new Error('Товар не найден');
        }
        return this.dataStore.deleteProduct(id);
    }

    async updateStock(id, quantity) {
        const product = await this.findById(id);
        if (!product) {
            throw new Error('Товар не найден');
        }

        const newStock = product.stock + quantity;
        if (newStock < 0) {
            throw new Error('Недостаточно товара на складе');
        }

        return this.dataStore.updateProduct(id, { stock: newStock });
    }

    getCategories() {
        const products = this.dataStore.getAllProducts();
        const categories = {};
        
        products.forEach(product => {
            if (!categories[product.category]) {
                categories[product.category] = {
                    name: product.category,
                    count: 1,
                    totalValue: product.price * product.stock
                };
            } else {
                categories[product.category].count++;
                categories[product.category].totalValue += product.price * product.stock;
            }
        });
        
        return Object.values(categories);
    }

    getPriceRange(products = null) {
        const productList = products || this.dataStore.getAllProducts();
        
        if (productList.length === 0) {
            return { min: 0, max: 0 };
        }
        
        const prices = productList.map(p => p.price);
        return {
            min: Math.min(...prices),
            max: Math.max(...prices),
            avg: prices.reduce((a, b) => a + b, 0) / prices.length
        };
    }

    async getStatistics() {
        const products = this.dataStore.getAllProducts();
        const stats = {
            total: products.length,
            totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
            totalStock: products.reduce((sum, p) => sum + p.stock, 0),
            categories: this.getCategories(),
            lowStock: products.filter(p => p.stock < 5).length,
            topRated: products.sort((a, b) => b.rating - a.rating).slice(0, 5)
        };
        return stats;
    }
}

module.exports = new ProductModel();