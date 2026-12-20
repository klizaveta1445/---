import {HeaderComponent} from "../../components/header/index.js";
import {FilterButtonsComponent} from "../../components/filter-buttons/index.js";
import {SearchInputComponent} from "../../components/search-input/index.js";
import {AddButtonComponent} from "../../components/add-button/index.js";
import {PhotoCardComponent} from "../../components/photo-card/index.js";
import {ProductPage} from "../product/index.js";
import {EditPage} from "../edit/index.js";
import {categories} from "../../data/categories.js";
import {ajax} from "../../modules/ajax.js";
import {photoUrls} from "../../modules/photoUrls.js";
import {getErrorHTML} from "../../modules/errorMessage.js";

let currentFilter = 'all'
let currentTitle = ''

let lastRequest = 0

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

    getHTML() {
        return (
            `
                <div class="page-content">
                    <div id="toolbar" class="d-flex flex-wrap gap-3 align-items-center mb-4"></div>
                    <div id="main-page" class="d-flex flex-wrap gap-3"></div>
                </div>
            `
        )
    }


    clickCard(e) {
        const photoId = Number(e.currentTarget.dataset.id)
        const productPage = new ProductPage(this.parent, photoId)
        productPage.render()
    }

    clickEdit(e) {
        const photoId = Number(e.currentTarget.dataset.id)
        const editPage = new EditPage(this.parent, photoId)
        editPage.render()
    }

    clickAdd() {
        const editPage = new EditPage(this.parent)
        editPage.render()
    }

    changeFilter(value) {
        currentFilter = value
        this.getData()
    }

    searchByTitle(value) {
        currentTitle = value
        this.getData()
    }

    clickHome() {
        this.render()
    }


    async getData() {
        const requestId = ++lastRequest

        this.pageRoot.innerHTML = '<div class="spinner-border" role="status"></div>'

        const url = photoUrls.getPhotos({title: currentTitle, category: currentFilter})

        try {
            const {data, status} = await ajax.get(url)

            if (requestId !== lastRequest) return
            this.renderData(data, status)
        } catch (error) {
            console.error('Ошибка запроса:', error)
            if (requestId !== lastRequest) return
            this.renderData(null, 0)
        }
    }

    renderData(data, status) {
        const root = this.pageRoot
        if (!root) return  

        root.innerHTML = ''

        if (status !== 200 || !Array.isArray(data)) {
            root.insertAdjacentHTML('beforeend', getErrorHTML(status))
            return
        }
        if (data.length === 0) {
            root.insertAdjacentHTML('beforeend', '<p class="fw-bold fs-5">Ничего не найдено</p>')
            return
        }

        data.forEach((item) => {
            const photoCard = new PhotoCardComponent(root)
            photoCard.render(item, this.clickCard.bind(this), this.clickEdit.bind(this))
        })
    }

    render() {
        this.parent.innerHTML = ''

        const header = new HeaderComponent(this.parent)
        header.render(this.clickHome.bind(this))

        this.parent.insertAdjacentHTML('beforeend', this.getHTML())

        const filter = new FilterButtonsComponent(this.toolbar)
        filter.render(categories, currentFilter, this.changeFilter.bind(this))

        const search = new SearchInputComponent(this.toolbar)
        search.render(currentTitle, this.searchByTitle.bind(this))

        const addButton = new AddButtonComponent(this.toolbar)
        addButton.render(this.clickAdd.bind(this))

        this.getData()
    }
}
