import {HeaderComponent} from "../../components/header/index.js";
import {FilterButtonsComponent} from "../../components/filter-buttons/index.js";
import {AddButtonComponent} from "../../components/add-button/index.js";
import {PhotoOfDayButtonComponent} from "../../components/photo-of-day-button/index.js";
import {PhotoCardComponent} from "../../components/photo-card/index.js";
import {CollageComponent} from "../../components/collage/index.js";
import {ProductPage} from "../product/index.js";
import {categories, getPhotos, addPhotos, deletePhoto} from "../../data/photos.js";
import {
    buildPhotoMatrix,
    getDiagonalsSumOfLikes,
    getGalleryStats,
    pickPhotoOfDay
} from "../../modules/photoTools.js";

let currentFilter = 'all'
let collageSize = 2
let previousPhotoOfDayId = null

export class MainPage {
    constructor(parent) {
        this.parent = parent
    }

    get pageRoot() {
        return document.getElementById('main-page')
    }

    get toolbar() {
        return document.getElementById('toolbar')
    }

    get collageRoot() {
        return document.getElementById('collage-root')
    }

    getHTML() {
        return (
            `
                <div class="page-content">
                    <div id="toolbar" class="d-flex flex-wrap gap-3 align-items-center mb-3"></div>
                    <p id="gallery-stats" class="fw-bold"></p>
                    <div id="main-page" class="d-flex flex-wrap gap-3"></div>
                    <div id="collage-root"></div>
                </div>
            `
        )
    }

    clickCard(e) {
        const photoId = Number(e.currentTarget.dataset.id)
        const productPage = new ProductPage(this.parent, photoId)
        productPage.render()
    }

    clickDelete(e) {
        const photoId = Number(e.currentTarget.dataset.id)
        deletePhoto(photoId)
        this.render()
    }

    clickAdd(photoCount) {
        addPhotos(photoCount)
        this.render()
    }

    clickPhotoOfDay() {
        const photoOfDay = pickPhotoOfDay(getPhotos(), previousPhotoOfDayId)
        if (photoOfDay === null) return

        previousPhotoOfDayId = photoOfDay.id
        const productPage = new ProductPage(this.parent, photoOfDay.id)
        productPage.render()
    }

    changeFilter(value) {
        currentFilter = value
        this.render()
    }

    changeCollageSize(size) {
        collageSize = size
        this.render()
    }

    clickHome() {
        this.render()
    }


    renderStats() {
        const stats = getGalleryStats(getPhotos())
        document.getElementById('gallery-stats').textContent =
            `В галерее: ${stats.photoCount} фото, авторов: ${stats.authorCount}, всего лайков: ${stats.totalLikes}`
    }

    renderCollage() {
        const photos = getPhotos()
        let photoMatrix = null
        let diagonalsSum = null

        if (photos.length >= collageSize * collageSize) {
            photoMatrix = buildPhotoMatrix(photos, collageSize)
            const likesMatrix = photoMatrix.map((photoRow) => photoRow.map((photo) => photo.likes))
            diagonalsSum = getDiagonalsSumOfLikes(likesMatrix)
        }

        const collage = new CollageComponent(this.collageRoot)
        collage.render(collageSize, photos.length, photoMatrix, diagonalsSum, this.changeCollageSize.bind(this))
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickHome.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        const filter = new FilterButtonsComponent(this.toolbar)
        filter.render(categories, currentFilter, this.changeFilter.bind(this))

        const addButton = new AddButtonComponent(this.toolbar)
        addButton.render(this.clickAdd.bind(this))

        const photoOfDayButton = new PhotoOfDayButtonComponent(this.toolbar)
        photoOfDayButton.render(this.clickPhotoOfDay.bind(this))

        this.renderStats()

        const data = getPhotos(currentFilter)
        if (data.length === 0) {
            this.pageRoot.insertAdjacentHTML('beforeend', '<p class="fw-bold fs-5">В этой категории пока нет фотографий</p>')
        }
        data.forEach((item) => {
            const photoCard = new PhotoCardComponent(this.pageRoot)
            photoCard.render(item, this.clickCard.bind(this), this.clickDelete.bind(this))
        })

        this.renderCollage()
    }
}
