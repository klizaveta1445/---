import {categories} from "../../data/categories.js";
import {getAlertHTML} from "../../modules/errorMessage.js";

const FIELDS = ['title', 'text', 'src', 'category', 'author', 'date']

export class PhotoFormComponent {
    constructor(parent) {
        this.parent = parent
    }

    addListeners(backListener, cardListener, saveListener) {
        document.getElementById("photo-form").addEventListener("submit", (e) => e.preventDefault())
        document.getElementById("form-back-button").addEventListener("click", backListener)
        document.getElementById("form-save-button").addEventListener("click", saveListener)
        if (cardListener) {
            document.getElementById("form-card-button").addEventListener("click", cardListener)
        }
    }

    getHTML(heading, hasCardButton) {
        const options = categories
            .filter((category) => category.value !== 'all')
            .map((category) => `<option value="${category.value}">${category.label}</option>`)
            .join('')

        return (
            `
                <div class="card photo-card mb-3" style="max-width: 700px;">
                    <div class="card-body">
                        <h4 class="card-title mb-3">${heading}</h4>
                        <form id="photo-form">
                            <div class="mb-3">
                                <label class="form-label" for="field-title">Название</label>
                                <input type="text" class="form-control" id="field-title">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-text">Описание</label>
                                <textarea class="form-control" id="field-text" rows="3"></textarea>
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-src">Ссылка на изображение</label>
                                <input type="text" class="form-control" id="field-src" placeholder="https://...">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-category">Категория</label>
                                <select class="form-select" id="field-category">${options}</select>
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-author">Автор</label>
                                <input type="text" class="form-control" id="field-author">
                            </div>
                            <div class="mb-3">
                                <label class="form-label" for="field-date">Дата</label>
                                <input type="text" class="form-control" id="field-date" placeholder="дд.мм.гггг">
                            </div>
                        </form>
                        <div id="form-message"></div>
                        <div class="btn-group" role="group" aria-label="Навигация">
                            <button id="form-back-button" class="btn btn-primary" type="button">← К списку</button>
                            ${hasCardButton ? '<button id="form-card-button" class="btn btn-outline-primary" type="button">К карточке</button>' : ''}
                            <button id="form-save-button" class="btn btn-success" type="button">Сохранить</button>
                        </div>
                    </div>
                </div>
            `
        )
    }

    fill(data) {
        FIELDS.forEach((field) => {
            document.getElementById(`field-${field}`).value = data[field] ?? ''
        })
    }

    getValues() {
        const values = {}
        FIELDS.forEach((field) => {
            values[field] = document.getElementById(`field-${field}`).value.trim()
        })
        return values
    }

    showMessage(text, type = 'danger') {
        document.getElementById('form-message').innerHTML = getAlertHTML(text, type)
    }

    render(heading, backListener, cardListener, saveListener) {
        const html = this.getHTML(heading, Boolean(cardListener))
        this.parent.insertAdjacentHTML('beforeend', html)
        this.addListeners(backListener, cardListener, saveListener)
    }
}
