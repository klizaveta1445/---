import {HeaderComponent} from "../../components/header/index.js";
import {PhotoFormComponent} from "../../components/photo-form/index.js";
import {MainPage} from "../main/index.js";
import {ProductPage} from "../product/index.js";
import {ajax} from "../../modules/ajax.js";
import {photoUrls} from "../../modules/photoUrls.js";
import {getErrorHTML} from "../../modules/errorMessage.js";

export class EditPage {
    constructor(parent, id = null) {
        this.parent = parent
        this.id = id
        this.form = null
    }

    get pageRoot() {
        return document.getElementById('edit-page')
    }

    getHTML() {
        return (
            `
                <div id="edit-page" class="page-content"></div>
            `
        )
    }

    clickBack() {
        const mainPage = new MainPage(this.parent)
        mainPage.render()
    }

    clickCard() {
        const productPage = new ProductPage(this.parent, this.id)
        productPage.render()
    }

    async clickSave() {
        const values = this.form.getValues()

        if (!values.title || !values.text || !values.src) {
            this.form.showMessage('Заполните название, описание и ссылку на изображение.', 'warning')
            return
        }

        if (this.id === null) {
            if (!values.author) delete values.author
            if (!values.date) delete values.date
        }

        const saveButton = document.getElementById('form-save-button')
        saveButton.disabled = true

        try {
            const result = this.id === null
                ? await ajax.post(photoUrls.createPhoto(), values)
                : await ajax.patch(photoUrls.updatePhotoById(this.id), values)

            if (result.status === 200 || result.status === 201) {
                this.clickBack()
                return
            }

            const text = result.data?.error || `Ошибка сохранения (код ${result.status}).`
            this.form.showMessage(text, 'danger')
        } catch (error) {
            console.error('Ошибка запроса:', error)
            this.form.showMessage('Не удалось связаться с сервером.', 'danger')
        } finally {
            if (saveButton.isConnected) saveButton.disabled = false
        }
    }

    async getData() {
        try {
            const {data, status} = await ajax.get(photoUrls.getPhotoById(this.id))
            this.renderData(data, status)
        } catch (error) {
            console.error('Ошибка запроса:', error)
            this.renderData(null, 0)
        }
    }

    renderData(data, status) {
        const root = this.pageRoot
        if (!root) return   

        if (status !== 200 || !data) {
            root.insertAdjacentHTML('beforeend', getErrorHTML(status))
            return
        }

        this.form = new PhotoFormComponent(root)
        this.form.render(
            'Редактирование фотографии',
            this.clickBack.bind(this),
            this.clickCard.bind(this),
            this.clickSave.bind(this)
        )
        this.form.fill(data)
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickBack.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        if (this.id === null) {
            this.form = new PhotoFormComponent(this.pageRoot)
            this.form.render(
                'Добавление фотографии',
                this.clickBack.bind(this),
                null,
                this.clickSave.bind(this)
            )
        } else {
            this.getData()
        }
    }
}
