class TaskQueue {
    constructor(maxSize = 10) {
        this.queue = [];
        this.maxSize = maxSize;
        this.isProcessing = false;
        this.consumers = [];
    }

    // Producer: добавляет задачу в очередь
    produce(task) {
        if (this.queue.length >= this.maxSize) {
            console.log('Очередь переполнена, задача отброшена');
            return false;
        }

        const taskWithId = {
            id: Date.now() + Math.random(),
            ...task,
            createdAt: new Date(),
            status: 'pending'
        };

        this.queue.push(taskWithId);
        console.log(`Задача добавлена: ${task.type} (в очереди: ${this.queue.length})`);
        
        // Автоматически запускаем обработку
        if (!this.isProcessing) {
            this.startProcessing();
        }

        return taskWithId.id;
    }

    // Consumer: регистрирует обработчик
    registerConsumer(consumer) {
        this.consumers.push(consumer);
        console.log(`Зарегистрирован потребитель: ${consumer.name}`);
    }

    // Обработка очереди
    async startProcessing() {
        if (this.isProcessing || this.queue.length === 0) return;

        this.isProcessing = true;
        console.log('Начало обработки очереди задач');

        while (this.queue.length > 0) {
            const task = this.queue.shift();
            
            try {
                console.log(`Обработка задачи: ${task.type} #${task.id}`);
                task.status = 'processing';
                task.startedAt = new Date();

                // Находим подходящего потребителя
                const consumer = this.consumers.find(c => c.canHandle(task));
                if (consumer) {
                    const result = await consumer.handle(task);
                    task.status = 'completed';
                    task.result = result;
                    task.completedAt = new Date();
                    
                    console.log(`Задача выполнена: ${task.type} #${task.id}`);
                } else {
                    task.status = 'failed';
                    task.error = 'No consumer available';
                    console.log(`Нет потребителя для задачи: ${task.type}`);
                }
            } catch (error) {
                task.status = 'error';
                task.error = error.message;
                console.error(`Ошибка обработки задачи: ${error.message}`);
            }

            // Имитация задержки обработки
            await this.delay(100);
        }

        this.isProcessing = false;
        console.log('Обработка очереди завершена');
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    getQueueStatus() {
        return {
            total: this.queue.length,
            processing: this.isProcessing,
            maxSize: this.maxSize,
            consumers: this.consumers.length
        };
    }

    clearQueue() {
        const cleared = this.queue.length;
        this.queue = [];
        console.log(`Очередь очищена, удалено задач: ${cleared}`);
        return cleared;
    }
}

// Конкретные потребители
class EmailConsumer {
    constructor() {
        this.name = 'EmailConsumer';
        this.handledTypes = ['send_email', 'notification'];
    }

    canHandle(task) {
        return this.handledTypes.includes(task.type);
    }

    async handle(task) {
        console.log(`Отправка email: ${task.data.to}`);
        // Имитация отправки email
        await this.delay(200);
        return { sent: true, messageId: 'email-' + Date.now() };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class OrderProcessorConsumer {
    constructor() {
        this.name = 'OrderProcessor';
        this.handledTypes = ['process_order', 'update_inventory'];
    }

    canHandle(task) {
        return this.handledTypes.includes(task.type);
    }

    async handle(task) {
        console.log(`Обработка заказа: ${task.data.orderId}`);
        // Имитация обработки заказа
        await this.delay(300);
        return { processed: true, orderId: task.data.orderId };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

class AnalyticsConsumer {
    constructor() {
        this.name = 'AnalyticsConsumer';
        this.handledTypes = ['track_event', 'log_analytics'];
    }

    canHandle(task) {
        return this.handledTypes.includes(task.type);
    }

    async handle(task) {
        console.log(`Запись аналитики: ${task.data.event}`);
        // Имитация записи в аналитику
        await this.delay(50);
        return { tracked: true, timestamp: new Date() };
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Менеджер задач системы
class SystemTaskManager {
    constructor() {
        this.taskQueue = new TaskQueue(20);
        this.setupConsumers();
    }

    setupConsumers() {
        this.taskQueue.registerConsumer(new EmailConsumer());
        this.taskQueue.registerConsumer(new OrderProcessorConsumer());
        this.taskQueue.registerConsumer(new AnalyticsConsumer());
    }

    // Методы для создания задач
    sendEmail(to, subject, body) {
        return this.taskQueue.produce({
            type: 'send_email',
            data: { to, subject, body },
            priority: 'normal'
        });
    }

    processOrder(orderId, items) {
        return this.taskQueue.produce({
            type: 'process_order',
            data: { orderId, items },
            priority: 'high'
        });
    }

    trackEvent(eventName, data) {
        return this.taskQueue.produce({
            type: 'track_event',
            data: { event: eventName, ...data },
            priority: 'low'
        });
    }

    getSystemStatus() {
        return this.taskQueue.getQueueStatus();
    }
}

module.exports = {
    TaskQueue,
    EmailConsumer,
    OrderProcessorConsumer,
    AnalyticsConsumer,
    SystemTaskManager
};