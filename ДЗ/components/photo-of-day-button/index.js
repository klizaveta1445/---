export class PhotoOfDayButtonComponent {
    constructor(parent) {
        this.parent = parent;
    }

    addListeners(listener) {
        document
            .getElementById("photo-of-day-button")
            .addEventListener("click", listener)
    }

    getHTML() {
        return (
            `
                <button id="photo-of-day-button" class="btn btn-outline-primary" type="button">🎲 Фото дня</button>
            `
        )
    }

    render(listener) {
        const html = this.getHTML()
        this.parent.insertAdjacentHTML('beforeend', html)
        this.addListeners(listener)
    }
}
