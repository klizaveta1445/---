export function getErrorHTML(status) {
    let text

    if (status === 0) {
        text = 'Не удалось связаться с сервером. Проверьте, что сервер из ЛР4 запущен (http://localhost:3000). ' +
               'Если он запущен, запрос, скорее всего, заблокирован политикой CORS (подробности в консоли браузера).'
    } else if (status === 404) {
        text = 'Фотография не найдена.'
    } else {
        text = `Ошибка при получении данных (код ${status}).`
    }

    return `<div class="alert alert-danger" role="alert">${text}</div>`
}