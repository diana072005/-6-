class LegacyPaymentSystem {
    makePayment(amount, cardNumber, expiryDate, cvv) {
        console.log(`Legacy: Processing payment of ${amount} with card ${cardNumber}`);
        return {
            transactionId: 'LEG-' + Date.now(),
            status: 'completed',
            amount: amount,
            timestamp: new Date()
        };
    }
}

class ModernPaymentGateway {
    processPayment(paymentDetails) {
        console.log(`Modern: Processing payment for ${paymentDetails.amount}`);
        return {
            transactionId: 'MOD-' + Date.now(),
            status: 'success',
            amount: paymentDetails.amount,
            currency: paymentDetails.currency || 'RUB',
            timestamp: new Date()
        };
    }
}

// Адаптер для совместимости старой системы с новым интерфейсом
class PaymentAdapter {
    constructor(legacySystem) {
        this.legacySystem = legacySystem;
    }

    processPayment(paymentDetails) {
        // Преобразуем новый формат в старый
        const legacyResult = this.legacySystem.makePayment(
            paymentDetails.amount,
            paymentDetails.cardNumber,
            paymentDetails.expiryDate,
            paymentDetails.cvv
        );

        // Преобразуем результат в новый формат
        return {
            transactionId: legacyResult.transactionId,
            status: legacyResult.status === 'completed' ? 'success' : 'failed',
            amount: legacyResult.amount,
            currency: paymentDetails.currency || 'RUB',
            timestamp: legacyResult.timestamp
        };
    }
}

// Фасад для упрощения работы с платежами
class PaymentFacade {
    constructor() {
        this.legacySystem = new LegacyPaymentSystem();
        this.modernGateway = new ModernPaymentGateway();
        this.adapter = new PaymentAdapter(this.legacySystem);
    }

    // Единый простой интерфейс для клиента
    pay(amount, method = 'modern', details = {}) {
        console.log(`Processing ${method} payment of ${amount} RUB`);

        if (method === 'modern') {
            return this.modernGateway.processPayment({
                amount: amount,
                ...details
            });
        } else if (method === 'legacy') {
            return this.adapter.processPayment({
                amount: amount,
                currency: 'RUB',
                ...details
            });
        } else {
            throw new Error('Unsupported payment method');
        }
    }

    // Дополнительные удобные методы
    payWithCard(amount, cardDetails) {
        return this.pay(amount, 'modern', {
            cardNumber: cardDetails.number,
            expiryDate: cardDetails.expiry,
            cvv: cardDetails.cvv
        });
    }

    getPaymentMethods() {
        return [
            { id: 'card', name: 'Банковская карта', type: 'modern' },
            { id: 'paypal', name: 'PayPal', type: 'modern' },
            { id: 'legacy-card', name: 'Старая система (карта)', type: 'legacy' }
        ];
    }
}

module.exports = {
    LegacyPaymentSystem,
    ModernPaymentGateway,
    PaymentAdapter,
    PaymentFacade
};