import {HeaderComponent} from "../../components/header/index.js";
import {PhotoComponent} from "../../components/photo/index.js";
import {MainPage} from "../main/index.js";
import {EditPage} from "../edit/index.js";
import {ajax} from "../../modules/ajax.js";
import {photoUrls} from "../../modules/photoUrls.js";
import {getErrorHTML, getAlertHTML} from "../../modules/errorMessage.js";

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent
        this.id = id
    }

    get pageRoot() {
        return document.getElementById('product-page')
    }

    getHTML() {
        return (
            `
                <div id="product-page" class="page-content"></div>
            `
        )
    }

    clickBack() {
        const mainPage = new MainPage(this.parent)
        mainPage.render()
    }

    clickEdit() {
        const editPage = new EditPage(this.parent, this.id)
        editPage.render()
    }

    async clickDelete() {
        if (!confirm('Удалить эту фотографию?')) return

        try {
            const {status} = await ajax.delete(photoUrls.removePhotoById(this.id))

            if (status === 204) {
                this.clickBack()
                return
            }
            const text = status === 404 ? 'Фотография уже удалена.' : `Не удалось удалить фотографию (код ${status}).`
            this.pageRoot.insertAdjacentHTML('afterbegin', getAlertHTML(text))
        } catch (error) {
            console.error('Ошибка запроса:', error)
            this.pageRoot.insertAdjacentHTML('afterbegin', getErrorHTML(0))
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

        const photo = new PhotoComponent(root)
        photo.render(
            data,
            this.clickBack.bind(this),
            this.clickEdit.bind(this),
            this.clickDelete.bind(this)
        )
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickBack.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        this.getData()
    }
}
