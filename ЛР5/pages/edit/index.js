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

    getData() {
        ajax.get(photoUrls.getPhotoById(this.id), (data, status) => {
            this.renderData(data, status)
        })
    }

    renderData(data, status) {
        const root = this.pageRoot
        if (!root) return   

        if (status !== 200 || !data) {
            root.insertAdjacentHTML('beforeend', getErrorHTML(status))
            return
        }

        const form = new PhotoFormComponent(root)
        form.render('Редактирование фотографии', this.clickBack.bind(this), this.clickCard.bind(this))
        form.fill(data)
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickBack.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        if (this.id === null) {
            const form = new PhotoFormComponent(this.pageRoot)
            form.render('Добавление фотографии', this.clickBack.bind(this))
        } else {
            this.getData()
        }
    }
}
