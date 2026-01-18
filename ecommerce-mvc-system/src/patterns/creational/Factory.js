class NotificationFactory {
    static createNotification(type, options) {
        switch(type) {
            case 'email':
                return new EmailNotification(options);
            case 'sms':
                return new SmsNotification(options);
            case 'push':
                return new PushNotification(options);
            default:
                throw new Error(`Тип уведомления ${type} не поддерживается`);
        }
    }
}

class EmailNotification {
    constructor({ to, subject, body }) {
        this.to = to;
        this.subject = subject;
        this.body = body;
        this.type = 'email';
    }

    send() {
        console.log(`Отправка email на ${this.to}: ${this.subject}`);
        // В реальном проекте здесь будет логика отправки email
        return { success: true, message: 'Email отправлен' };
    }

    getTemplate() {
        return `
            Уважаемый клиент!
            
            ${this.body}
            
            С уважением,
            Команда E-commerce Store
        `;
    }
}

class SmsNotification {
    constructor({ phone, message }) {
        this.phone = phone;
        this.message = message;
        this.type = 'sms';
    }

    send() {
        console.log(`Отправка SMS на ${this.phone}: ${this.message.substring(0, 30)}...`);
        return { success: true, message: 'SMS отправлено' };
    }
}

class PushNotification {
    constructor({ deviceToken, title, body }) {
        this.deviceToken = deviceToken;
        this.title = title;
        this.body = body;
        this.type = 'push';
    }

    send() {
        console.log(`Push уведомление: ${this.title}`);
        return { success: true, message: 'Push уведомление отправлено' };
    }
}

// Пример использования
module.exports = {
    NotificationFactory,
    EmailNotification,
    SmsNotification,
    PushNotification
};