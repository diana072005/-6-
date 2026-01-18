const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const connectDB = require('./config/database');
const routes = require('./routes');
const methodOverride = require('method-override');

require('dotenv').config();

// Подключение к базе данных
connectDB();

// Создание Express приложения
const app = express();
const PORT = process.env.PORT || 3000;

// Настройка шаблонизатора EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(methodOverride('_method'));

// Подключение маршрутов
app.use('/', routes);

// Обработка 404 ошибок
app.use((req, res) => {
    res.status(404).render('error', { 
        message: 'Страница не найдена',
        title: '404 - Страница не найдена'
    });
});

// Обработка ошибок сервера
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).render('error', { 
        message: 'Внутренняя ошибка сервера',
        title: '500 - Ошибка сервера'
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на http://localhost:${PORT}`);
    console.log(`Режим: ${process.env.NODE_ENV || 'development'}`);
});