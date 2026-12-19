const express = require('express');
const path = require('path');
const photosRouter = require('./routes/photos');
const photosService = require('./services/photosService');

const app = express();
const PORT = 3000;

const DATA_FILE_PATH = path.join(__dirname, 'data/photos.json');

photosService.init(DATA_FILE_PATH);

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); 
});

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/photos', photosRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

app.use((err, req, res, next) => {
    console.error(err);
    const status = err.status || 500;
    const message = status === 400 ? 'Некорректный JSON в теле запроса' : 'Внутренняя ошибка сервера';
    res.status(status).json({ error: message });
});


app.listen(PORT, () => {
    console.log(`Сервер запущен по адресу http://localhost:${PORT}`);
});