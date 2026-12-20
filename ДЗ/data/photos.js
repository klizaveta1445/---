import {fillPhotoSlots} from "../modules/photoTools.js";

export const categories = [
    {value: 'all', label: 'Все'},
    {value: 'nature', label: 'Природа'},
    {value: 'animals', label: 'Животные'},
]

const getPictureUrl = (pictureId, width, height) => `https://picsum.photos/id/${pictureId}/${width}/${height}`

const photos = [
    {id: 1, category: 'nature', author: 'Крош', date: '12.05.2025', title: 'Речной каньон',
     text: 'Река, которая нашла дорогу между скал.',
     width: 800, height: 600, likes: 24, src: getPictureUrl(1015, 800, 600)},
    {id: 2, category: 'nature', author: 'Ёжик', date: '03.06.2025', title: 'Горная долина',
     text: 'Утренний туман над горами.',
     width: 1200, height: 800, likes: 31, src: getPictureUrl(1018, 1200, 800)},
    {id: 3, category: 'animals', author: 'Нюша', date: '21.06.2025', title: 'Чёрный щенок',
     text: 'Самый любопытный житель двора.',
     width: 640, height: 480, likes: 45, src: getPictureUrl(237, 640, 480)},
    {id: 4, category: 'animals', author: 'Бараш', date: '08.07.2025', title: 'Мопс в одеяле',
     text: 'Тёплый уголок для отдыха.',
     width: 600, height: 600, likes: 52, src: getPictureUrl(1025, 600, 600)},
    {id: 5, category: 'animals', author: 'Лосяш', date: '15.07.2025', title: 'Лев на отдыхе',
     text: 'Король саванны в послеобеденный час.',
     width: 1280, height: 720, likes: 38, src: getPictureUrl(1074, 1280, 720)},
    {id: 6, category: 'nature', author: 'Совунья', date: '30.07.2025', title: 'Лес у озера',
     text: 'Тихое место для долгих прогулок.',
     width: 1024, height: 768, likes: 19, src: getPictureUrl(10, 1024, 768)},
    {id: 7, category: 'animals', author: 'Копатыч', date: '11.08.2025', title: 'Бурый медведь',
     text: 'Хозяин леса вышел на прогулку.',
     width: 900, height: 600, likes: 27, src: getPictureUrl(1020, 900, 600)},
]

const firstPhoto = {...photos[0]}

let nextId = Math.max(...photos.map(p => p.id)) + 1

export function getPhotos(category = 'all') {
    if (category === 'all') return [...photos]
    return photos.filter(photo => photo.category === category)
}

export function getPhotoById(id) {
    return photos.find(photo => photo.id === id)
}

export function addPhotos(photoCount) {
    const source = photos.length > 0 ? photos[0] : firstPhoto
    const photoSlots = fillPhotoSlots(photoCount, source)

    photoSlots.forEach((slot) => {
        photos.push({...slot, id: nextId++})
    })
}

export function deletePhoto(id) {
    const index = photos.findIndex(photo => photo.id === id)
    if (index !== -1) photos.splice(index, 1)
}
