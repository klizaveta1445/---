export class AddButtonComponent {
    constructor(parent) {
        this.parent = parent;
    }

    addListeners(listener) {
        const countInput = document.getElementById("add-count")

        document
            .getElementById("add-button")
            .addEventListener("click", () => listener(Number(countInput.value)))
    }

    getHTML() {
        return (
            `
                <div class="input-group" style="width: 270px;">
                    <input type="number" id="add-count" class="form-control" value="1" min="1" max="10"
                           title="Сколько копий первой фотографии добавить">
                    <button id="add-button" class="btn btn-success" type="button">➕ Добавить фото</button>
                </div>
            `
        )
    }

    render(listener) {
        const html = this.getHTML()
        this.parent.insertAdjacentHTML('beforeend', html)
        this.addListeners(listener)
    }
}
