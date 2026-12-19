class PhotoUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }

    getPhotos(params = {}) {
        const query = new URLSearchParams();
        if (params.title) query.set('title', params.title);
        if (params.category && params.category !== 'all') query.set('category', params.category);

        const queryString = query.toString();
        return queryString
            ? `${this.baseUrl}/photos?${queryString}`
            : `${this.baseUrl}/photos`;
    }

    getPhotoById(id) {
        return `${this.baseUrl}/photos/${id}`;
    }

    createPhoto() {
        return `${this.baseUrl}/photos`;
    }

    removePhotoById(id) {
        return `${this.baseUrl}/photos/${id}`;
    }

    updatePhotoById(id) {
        return `${this.baseUrl}/photos/${id}`;
    }
}

export const photoUrls = new PhotoUrls();