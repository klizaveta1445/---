export const categories = [
    {value: 'all', label: 'Все'},
    {value: 'nature', label: 'Природа'},
    {value: 'animals', label: 'Животные'},
]

export function getCategoryName(value) {
    const category = categories.find(item => item.value === value)
    return category ? category.label : value
}
