export function getAlertHTML(text, type = 'danger') {
    return `<div class="alert alert-${type}" role="alert">${text}</div>`
}

export function getErrorHTML(status) {
    let text

    if (status === 0) {
        text = 'Не удалось связаться с сервером. Проверьте, что сервер запущен.'
    } else if (status === 404) {
        text = 'Фотография не найдена.'
    } else {
        text = `Ошибка при получении данных (код ${status}).`
    }

    return getAlertHTML(text, 'danger')
}