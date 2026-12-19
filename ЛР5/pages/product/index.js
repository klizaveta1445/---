import {HeaderComponent} from "../../components/header/index.js";
import {PhotoComponent} from "../../components/photo/index.js";
import {MainPage} from "../main/index.js";
import {EditPage} from "../edit/index.js";
import {ajax} from "../../modules/ajax.js";
import {photoUrls} from "../../modules/photoUrls.js";
import {getErrorHTML} from "../../modules/errorMessage.js";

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

        const photo = new PhotoComponent(root)
        photo.render(data, this.clickBack.bind(this), this.clickEdit.bind(this))
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickBack.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        this.getData()
    }
}
