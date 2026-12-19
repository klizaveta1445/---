const photosService = require('../services/photosService');

const ALLOWED_CATEGORIES = ['nature', 'animals'];

const FIELDS = ['src', 'title', 'text', 'category', 'author', 'date'];

const getAllPhotos = (req, res) => {
    const { title, category } = req.query;
    const photos = photosService.findAll(title, category);
    res.json(photos);
};

const getPhotoById = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'id должен быть числом' });
    }

    const photo = photosService.findOne(id);

    if (!photo) {
        return res.status(404).json({ error: 'Фотография не найдена' });
    }

    res.json(photo);
};

const createPhoto = (req, res) => {
    const body = req.body || {};   
    const { src, title, text, category, author, date } = body;

    if (!src || !title || !text || !category) {
        return res.status(400).json({ error: 'Не заполнены обязательные поля: src, title, text, category' });
    }
    if (!ALLOWED_CATEGORIES.includes(category)) {
        return res.status(400).json({ error: 'category должна быть nature или animals' });
    }

    const newPhoto = photosService.create({
        src,
        title,
        text,
        category,
        author: author || 'Неизвестный автор',
        date: date || new Date().toLocaleDateString('ru-RU')
    });

    res.status(201).json(newPhoto);
};

const updatePhoto = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'id должен быть числом' });
    }

    const body = req.body || {};
    const changes = {};
    FIELDS.forEach((field) => {
        if (body[field] !== undefined) changes[field] = body[field];
    });

    if (Object.keys(changes).length === 0) {
        return res.status(400).json({ error: 'Нет полей для обновления' });
    }
    if (changes.category !== undefined && !ALLOWED_CATEGORIES.includes(changes.category)) {
        return res.status(400).json({ error: 'category должна быть nature или animals' });
    }

    const updatedPhoto = photosService.update(id, changes);

    if (!updatedPhoto) {
        return res.status(404).json({ error: 'Фотография не найдена' });
    }

    res.json(updatedPhoto);
};

const deletePhoto = (req, res) => {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'id должен быть числом' });
    }

    const success = photosService.remove(id);

    if (!success) {
        return res.status(404).json({ error: 'Фотография не найдена' });
    }

    res.status(204).send(); 
};

module.exports = {
    getAllPhotos,
    getPhotoById,
    createPhoto,
    updatePhoto,
    deletePhoto
};
