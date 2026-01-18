const connectDB = async () => {
    console.log('Режим разработки: База данных отключена');
    console.log('Все данные хранятся в памяти');
    return Promise.resolve();
};

module.exports = connectDB;