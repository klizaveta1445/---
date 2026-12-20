export class CollageComponent {
    constructor(parent) {
        this.parent = parent
    }

    addListeners(listener) {
        document
            .querySelectorAll('[data-collage-size]')
            .forEach((button) => {
                button.addEventListener("click", () => listener(Number(button.dataset.collageSize)))
            })
    }

    getHTML(size, photoCount, photoMatrix, diagonalsSum) {
        let content

        if (photoMatrix === null) {
            content = `<p class="mb-0">Для коллажа ${size} × ${size} нужно ${size * size} фото, сейчас в галерее ${photoCount}.</p>`
        } else {
            const cells = photoMatrix.map((photoRow, row) => (
                photoRow.map((photo, column) => {
                    const isDiagonal = row === column || row + column === size - 1
                    return (
                        `
                            <div class="collage-cell ${isDiagonal ? 'collage-diagonal' : ''}">
                                <img src="${photo.src}" alt="${photo.title}">
                                <span>❤ ${photo.likes}</span>
                            </div>
                        `
                    )
                }).join('')
            )).join('')

            content = (
                `
                    <div class="collage-grid" style="grid-template-columns: repeat(${size}, 1fr);">${cells}</div>
                    <p class="mb-0">Сумма лайков по диагоналям: <b>${diagonalsSum}</b></p>
                `
            )
        }

        return (
            `
                <div class="card photo-card mt-4" style="max-width: 420px;">
                    <div class="card-body">
                        <h5 class="card-title">Фотоколлаж</h5>
                        <div class="btn-group mb-3" role="group" aria-label="Размер коллажа">
                            <button type="button" class="btn btn-outline-primary ${size === 2 ? 'active' : ''}" data-collage-size="2">2 × 2</button>
                            <button type="button" class="btn btn-outline-primary ${size === 3 ? 'active' : ''}" data-collage-size="3">3 × 3</button>
                        </div>
                        ${content}
                    </div>
                </div>
            `
        )
    }

    render(size, photoCount, photoMatrix, diagonalsSum, listener) {
        const html = this.getHTML(size, photoCount, photoMatrix, diagonalsSum)
        this.parent.insertAdjacentHTML('beforeend', html)
        this.addListeners(listener)
    }
}
