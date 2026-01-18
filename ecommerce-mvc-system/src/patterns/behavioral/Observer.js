class Observable {
    constructor() {
        this.observers = [];
    }

    subscribe(observer) {
        this.observers.push(observer);
        console.log(`${observer.name} подписался на обновления`);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
        console.log(`${observer.name} отписался от обновлений`);
    }

    notify(event, data) {
        console.log(`Уведомление о событии: ${event}`);
        this.observers.forEach(observer => {
            if (observer.update) {
                observer.update(event, data);
            }
        });
    }
}

// Конкретные наблюдатели
class EmailNotifier {
    constructor(name = 'EmailNotifier') {
        this.name = name;
    }

    update(event, data) {
        switch(event) {
            case 'order_created':
                this.sendOrderConfirmation(data);
                break;
            case 'order_shipped':
                this.sendShippingNotification(data);
                break;
            case 'low_stock':
                this.sendLowStockAlert(data);
                break;
        }
    }

    sendOrderConfirmation(order) {
        console.log(`Отправка подтверждения заказа #${order.id} на ${order.email}`);
        // Реальная логика отправки email
    }

    sendShippingNotification(order) {
        console.log(`Отправка уведомления об отправке заказа #${order.id}`);
    }

    sendLowStockAlert(product) {
        console.log(`Отправка предупреждения о низком запасе: ${product.name}`);
    }
}

class AnalyticsTracker {
    constructor(name = 'AnalyticsTracker') {
        this.name = name;
    }

    update(event, data) {
        console.log(`Аналитика: событие ${event}`, {
            timestamp: new Date(),
            event,
            data: this.sanitizeData(data)
        });
    }

    sanitizeData(data) {
        // Удаляем конфиденциальные данные
        const sanitized = { ...data };
        if (sanitized.email) delete sanitized.email;
        if (sanitized.password) delete sanitized.password;
        if (sanitized.cardNumber) delete sanitized.cardNumber;
        return sanitized;
    }
}

class InventoryManager {
    constructor(name = 'InventoryManager') {
        this.name = name;
    }

    update(event, data) {
        if (event === 'order_created') {
            this.updateStock(data.items);
        }
    }

    updateStock(items) {
        items.forEach(item => {
            console.log(`Обновление запасов: ${item.productId} -${item.quantity} шт.`);
            // Реальная логика обновления запасов
        });
    }
}

// Менеджер событий магазина
class StoreEventManager extends Observable {
    constructor() {
        super();
        this.setupDefaultObservers();
    }

    setupDefaultObservers() {
        this.subscribe(new EmailNotifier());
        this.subscribe(new AnalyticsTracker());
        this.subscribe(new InventoryManager());
    }

    // Методы для генерации событий
    orderCreated(order) {
        this.notify('order_created', order);
    }

    orderShipped(order) {
        this.notify('order_shipped', order);
    }

    productLowStock(product) {
        this.notify('low_stock', product);
    }

    userRegistered(user) {
        this.notify('user_registered', user);
    }
}

module.exports = {
    Observable,
    EmailNotifier,
    AnalyticsTracker,
    InventoryManager,
    StoreEventManager
};