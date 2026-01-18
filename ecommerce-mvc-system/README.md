E-commerce MVC System - это система управления онлайн-магазином, построенная на архитектурном шаблоне Model-View-Controller (MVC). Проект демонстрирует применение основных принципов разработки ПО, включая разделение ответственности, модульность и масштабируемость.

Основные функции:

1. Управление пользователями (CRUD операции)
2. Управление товарами (в разработке)
3. Управление заказами (в разработке)
4. Аутентификация и авторизация (в разработке)
5. RESTful API для интеграции
   Компоненты архитектуры:
   Модель (Model)
6. Отвечает за данные и бизнес-логику
7. Взаимодействует с базой данных через Mongoose ODM (альтернатива в проектес 18.01.2026)
8. Содержит схемы данных и валидацию

Представление (View)

1. Отображает данные пользователю
2. Использует шаблонизатор EJS (Embedded JavaScript)
3. Разделена на компоненты (layouts, partials)

Контроллер (Controller)

1. Обрабатывает HTTP запросы
2. Координирует взаимодействие Model и View
3. Содержит бизнес-логику приложения

Установка и настройка
Предварительные требования
Node.js (версия 20.x или выше)

bash
node --version

# Если разблокируют

MongoDB (локально или облачно)

Локальная установка: https://docs.mongodb.com/manual/installation/

Или MongoDB Atlas: https://www.mongodb.com/cloud/atlas

npm или yarn

Шаги установки

1. Клонирование и настройка
   bash

# Клонирование проекта (если есть репозиторий)

git clone <repository-url>
cd ecommerce-mvc-system

# Или создание проекта с нуля

mkdir ecommerce-mvc-system
cd ecommerce-mvc-system 2. Инициализация проекта
bash

# Инициализация package.json

npm init -y

# Установка зависимостей

npm install express mongoose ejs body-parser dotenv method-override

# Установка dev-зависимостей

npm install --save-dev nodemon 3. Конфигурация окружения
Создайте файл .env в корне проекта:

env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce_db
NODE_ENV=development 4. Настройка базы данных
bash

# Запуск MongoDB (если установлена локально)

# Windows: запустите MongoDB как службу

# macOS: brew services start mongodb-community

# Linux: sudo systemctl start mongodb

Модели данных
User (Пользователь)
javascript
{
\_id: ObjectId,
name: String, // Имя пользователя
email: String, // Email (уникальный)
password: String, // Хэшированный пароль
role: String, // Роль: 'customer' | 'admin'
createdAt: Date, // Дата создания
updatedAt: Date // Дата обновления
}
Product (Товар) - в разработке
javascript
{
\_id: ObjectId,
name: String, // Название товара
description: String, // Описание
price: Number, // Цена
category: String, // Категория
stock: Number, // Количество на складе
images: [String] // Изображения
}
Order (Заказ) - в разработке
javascript
{
\_id: ObjectId,
userId: ObjectId, // Ссылка на пользователя
products: [ // Товары в заказе
{
productId: ObjectId,
quantity: Number,
price: Number
}
],
totalAmount: Number, // Общая сумма
status: String, // Статус: 'pending' | 'completed' | 'cancelled'
shippingAddress: Object // Адрес доставки
}

Запуск и тестирование
Команды для запуска:
bash

# Установка зависимостей

npm install

# Запуск в режиме разработки (с автоматической перезагрузкой)

npm run dev

Доступ к приложению:
Локально: http://localhost:3000

Пользователи: http://localhost:3000/users

API: http://localhost:3000/api/users (в разработке)

Тестирование с Postman:
GET всех пользователей

GET http://localhost:3000/users
POST создать пользователя

POST http://localhost:3000/users
Content-Type: application/json

{
"name": "Тестовый пользователь",
"email": "test@example.com",
"password": "test123",
"role": "customer"
}
PUT обновить пользователя

PUT http://localhost:3000/users/{id}
Content-Type: application/json

{
"name": "Обновленное имя",
"email": "updated@example.com"
}
DELETE удалить пользователя

DELETE http://localhost:3000/users/{id}

# С помощью браузера:
Увидеть всех пользователей:
Нажать управление пользователями на главной странице
Редактировать пользователя:
Нажать управление пользователями на главной странице -> нажать редактироваить -> внести изменения -> нажать кнопку сохранить
Удалить пользователя:
Нажать управление пользователями на главной странице -> нажать удалить пользователя -> нажать "Да" в сплывающем окне
