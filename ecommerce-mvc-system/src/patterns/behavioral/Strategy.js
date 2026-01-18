class PricingStrategy {
    calculatePrice(basePrice, quantity) {
        throw new Error('Метод calculatePrice должен быть реализован');
    }
}

// Конкретные стратегии
class RegularPricing extends PricingStrategy {
    calculatePrice(basePrice, quantity) {
        return basePrice * quantity;
    }
}

class DiscountPricing extends PricingStrategy {
    constructor(discountPercent) {
        super();
        this.discountPercent = discountPercent;
    }

    calculatePrice(basePrice, quantity) {
        const total = basePrice * quantity;
        return total - (total * this.discountPercent / 100);
    }
}

class BulkPricing extends PricingStrategy {
    constructor(threshold, discountPercent) {
        super();
        this.threshold = threshold;
        this.discountPercent = discountPercent;
    }

    calculatePrice(basePrice, quantity) {
        const total = basePrice * quantity;
        if (quantity >= this.threshold) {
            return total - (total * this.discountPercent / 100);
        }
        return total;
    }
}

class SeasonalPricing extends PricingStrategy {
    constructor(seasonMultiplier) {
        super();
        this.seasonMultiplier = seasonMultiplier;
    }

    calculatePrice(basePrice, quantity) {
        return (basePrice * quantity) * this.seasonMultiplier;
    }
}

// Контекст, который использует стратегию
class ShoppingCart {
    constructor() {
        this.items = [];
        this.pricingStrategy = new RegularPricing();
    }

    setPricingStrategy(strategy) {
        this.pricingStrategy = strategy;
        console.log(`Установлена стратегия ценообразования: ${strategy.constructor.name}`);
    }

    addItem(product, quantity) {
        this.items.push({ product, quantity });
        console.log(`Добавлен товар: ${product.name} x${quantity}`);
    }

    calculateTotal() {
        let total = 0;
        this.items.forEach(item => {
            total += this.pricingStrategy.calculatePrice(
                item.product.price, 
                item.quantity
            );
        });
        return Math.round(total * 100) / 100;
    }

    // Автоматический выбор стратегии на основе условий
    autoSelectStrategy(customerType = 'regular', season = 'normal') {
        if (customerType === 'vip') {
            this.setPricingStrategy(new DiscountPricing(15));
        } else if (season === 'holiday') {
            this.setPricingStrategy(new DiscountPricing(10));
        } else if (this.getTotalQuantity() >= 10) {
            this.setPricingStrategy(new BulkPricing(10, 5));
        } else {
            this.setPricingStrategy(new RegularPricing());
        }
    }

    getTotalQuantity() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    // Применение промокода
    applyPromoCode(code) {
        const promoCodes = {
            'SUMMER2024': new DiscountPricing(20),
            'BULK10': new BulkPricing(5, 15),
            'VIPCUSTOMER': new DiscountPricing(25)
        };

        if (promoCodes[code]) {
            this.setPricingStrategy(promoCodes[code]);
            return true;
        }
        return false;
    }
}

module.exports = {
    PricingStrategy,
    RegularPricing,
    DiscountPricing,
    BulkPricing,
    SeasonalPricing,
    ShoppingCart
};