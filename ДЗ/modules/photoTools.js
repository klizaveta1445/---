export function fillPhotoSlots(slotCount, photo) {
    const photoSlots = []

    if (!Number.isInteger(slotCount) || slotCount < 0) return photoSlots

    for (let i = 0; i < slotCount; i++) {
        photoSlots.push(photo)
    }
    return photoSlots
}

export function getSumAndMultOfPhotoSize(photoSize) {
    if (photoSize.length === 0) return {sum: 0, mult: 0}

    let sum = 0
    let mult = 1
    for (const side of photoSize) {
        sum += side
        mult *= side
    }
    return {sum, mult}
}

export function isSquareMatrix(matrix) {
    return Array.isArray(matrix) && matrix.every((row) => Array.isArray(row) && row.length === matrix.length)
}

export function getDiagonalsSumOfLikes(likesMatrix) {
    if (!isSquareMatrix(likesMatrix)) return null

    const size = likesMatrix.length
    let sum = 0

    for (let row = 0; row < size; row++) {
        sum += likesMatrix[row][row]                    
        const secondaryColumn = size - 1 - row          
        if (secondaryColumn !== row) {                  
            sum += likesMatrix[row][secondaryColumn]
        }
    }
    return sum
}

export function buildPhotoMatrix(photos, size) {
    const photoMatrix = []
    for (let row = 0; row < size; row++) {
        photoMatrix.push(photos.slice(row * size, (row + 1) * size))
    }
    return photoMatrix
}

export function pickPhotoOfDay(photos, previousPhotoId) {
    if (photos.length === 0) return null

    let photoOfDay
    do {
        photoOfDay = photos[Math.floor(Math.random() * photos.length)]
    } while (photos.length > 1 && photoOfDay.id === previousPhotoId)

    return photoOfDay
}

export function formatPhotoCaption(photo) {
    return `${photo.author.toUpperCase()} — «${photo.title}», ${photo.date}`
}

export function formatPhotoSizeInfo(photo) {
    const {sum, mult} = getSumAndMultOfPhotoSize([photo.width, photo.height])
    return `${photo.width} × ${photo.height} пикс. (сумма сторон: ${sum}, площадь: ${mult.toLocaleString('ru-RU')} пикс.)`
}

export function getGalleryStats(photos) {
    const authors = new Set()   
    let totalLikes = 0

    photos.forEach((photo) => {
        authors.add(photo.author)
        totalLikes += photo.likes
    })

    return {photoCount: photos.length, authorCount: authors.size, totalLikes}
}
