export class SearchInputComponent {
    constructor(parent) {
        this.parent = parent;
    }

    addListeners(listener) {
        const input = document.getElementById("search-input")

        document
            .getElementById("search-button")
            .addEventListener("click", () => listener(input.value.trim()))

        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") listener(input.value.trim())
        })
    }

    getHTML() {
        return (
            `
                <div class="input-group" style="width: 320px;">
                    <input type="text" id="search-input" class="form-control" placeholder="Поиск по названию">
                    <button id="search-button" class="btn btn-primary" type="button">Найти</button>
                </div>
            `
        )
    }

    render(value, listener) {
        const html = this.getHTML()
        this.parent.insertAdjacentHTML('beforeend', html)
        document.getElementById("search-input").value = value
        this.addListeners(listener)
    }
}
