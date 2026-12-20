class Ajax {
    /**
     * GET запрос
     * @param {string} url - Адрес запроса
     * @returns {Promise<{data: any, status: number}>}
     */
    get(url) {
        return this._request(url);
    }

    /**
     * POST запрос
     * @param {string} url - Адрес запроса
     * @param {object} data - Данные для отправки
     * @returns {Promise<{data: any, status: number}>}
     */
    post(url, data) {
        return this._request(url, this._jsonOptions('POST', data));
    }

    /**
     * PATCH запрос
     * @param {string} url - Адрес запроса
     * @param {object} data - Данные для обновления
     * @returns {Promise<{data: any, status: number}>}
     */
    patch(url, data) {
        return this._request(url, this._jsonOptions('PATCH', data));
    }

    /**
     * DELETE запрос
     * @param {string} url - Адрес запроса
     * @returns {Promise<{data: any, status: number}>}
     */
    delete(url) {
        return this._request(url, { method: 'DELETE' });
    }

    _jsonOptions(method, data) {
        return {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        };
    }

    async _request(url, options = {}) {
        const response = await fetch(url, options);
        const text = await response.text();

        let data = null;
        if (text) {
            try {
                data = JSON.parse(text);
            } catch (e) {
                console.error('Ошибка парсинга JSON:', e);
            }
        }

        return { data, status: response.status };
    }
}

export const ajax = new Ajax();
