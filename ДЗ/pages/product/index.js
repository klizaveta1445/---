import {HeaderComponent} from "../../components/header/index.js";
import {PhotoComponent} from "../../components/photo/index.js";
import {MainPage} from "../main/index.js";
import {getPhotoById, deletePhoto} from "../../data/photos.js";

const MODEL_URL = 'models/camera.glb'

export class ProductPage {
    constructor(parent, id) {
        this.parent = parent
        this.id = id
    }

    get pageRoot() {
        return document.getElementById('product-page')
    }

    get modelRoot() {
        return document.getElementById('model-root')
    }

    getHTML() {
        return (
            `
                <div id="product-page" class="page-content">
                    <div id="photo-root"></div>
                    <div id="model-root"></div>
                </div>
            `
        )
    }

    clickBack() {
        const mainPage = new MainPage(this.parent)
        mainPage.render()
    }

    clickDelete() {
        deletePhoto(this.id)
        this.clickBack()
    }

    async renderModel() {
        try {
            const {ModelViewerComponent} = await import("../../components/model-viewer/index.js")

            if (!this.modelRoot) return

            const viewer = new ModelViewerComponent(this.modelRoot)
            viewer.render(MODEL_URL)
        } catch (error) {
            console.error('Не удалось подключить three.js:', error)
            this.modelRoot?.insertAdjacentHTML(
                'beforeend',
                '<div class="alert alert-warning" role="alert">3D-модель недоступна: не удалось загрузить библиотеку three.js.</div>'
            )
        }
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickBack.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        const photoRoot = document.getElementById('photo-root')
        const data = getPhotoById(this.id)
        if (!data) {
            photoRoot.insertAdjacentHTML('beforeend', '<p class="fw-bold fs-5">Фото не найдено</p>')
            return
        }

        const photo = new PhotoComponent(photoRoot)
        photo.render(data, this.clickBack.bind(this), this.clickDelete.bind(this))

        this.renderModel()
    }
}
